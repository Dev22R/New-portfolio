import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ProjectGallery from "./ProjectGallery";
import { projectsData } from "../../data/portfolio";
import galleryManifest from "../../generated/gallery-manifest.json";

vi.mock("../../generated/gallery-manifest.json", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    default: {
      ...actual.default,
      "mixed-device-project": {
        id: "mixed-device-project",
        imageFolder: "mixed",
        loginOnly: false,
        slides: [
          {
            id: "mixed-desktop-1",
            fileName: "desktop-1.png",
            slug: "desktop-1",
            alt: "Mixed App - desktop home, desktop view",
            orientation: "desktop",
            width: 1440,
            height: 900,
            src: "/optimized-projects/mixed/desktop-1-1024w.webp",
            srcSet: "/optimized-projects/mixed/desktop-1-640w.webp 640w, /optimized-projects/mixed/desktop-1-1024w.webp 1024w",
            avifSrcSet: "/optimized-projects/mixed/desktop-1-640w.avif 640w",
            variants: []
          },
          {
            id: "mixed-mobile-1",
            fileName: "mobile-1.png",
            slug: "mobile-1",
            alt: "Mixed App - mobile feed, mobile view",
            orientation: "mobile",
            width: 390,
            height: 844,
            src: "/optimized-projects/mixed/mobile-1-640w.webp",
            srcSet: "/optimized-projects/mixed/mobile-1-640w.webp 640w",
            avifSrcSet: "/optimized-projects/mixed/mobile-1-640w.avif 640w",
            variants: []
          }
        ]
      }
    }
  };
});

describe("ProjectGallery", () => {
  beforeEach(() => {
    document.body.style.overflow = "";
  });

  it("renders the exact number of slides from the manifest", () => {
    const gharzo = projectsData.find((p) => p.id === "gharzo-reality");
    const expectedCount = galleryManifest["gharzo-reality"].slides.length;

    render(<ProjectGallery project={gharzo} />);

    const slides = screen.getAllByRole("group", { hidden: true }).filter(
      (el) => el.getAttribute("aria-roledescription") === "slide"
    );
    expect(slides).toHaveLength(expectedCount);
    expect(screen.getByText(`1 / ${expectedCount}`)).toBeInTheDocument();
  });

  it("supports next/previous buttons and keyboard navigation", () => {
    const immpact = projectsData.find((p) => p.id === "immpact-tech");
    const total = galleryManifest["immpact-tech"].slides.length;

    render(<ProjectGallery project={immpact} />);

    const nextButtons = screen.getAllByRole("button", { name: "Next slide" });
    fireEvent.click(nextButtons[0]);
    expect(screen.getByText(`2 / ${total}`)).toBeInTheDocument();

    const prevButtons = screen.getAllByRole("button", { name: "Previous slide" });
    fireEvent.click(prevButtons[0]);
    expect(screen.getByText(`1 / ${total}`)).toBeInTheDocument();

    const carousel = screen.getByRole("region");
    fireEvent.keyDown(carousel, { key: "ArrowRight" });
    expect(screen.getByText(`2 / ${total}`)).toBeInTheDocument();

    fireEvent.keyDown(carousel, { key: "End" });
    expect(screen.getByText(`${total} / ${total}`)).toBeInTheDocument();

    fireEvent.keyDown(carousel, { key: "Home" });
    expect(screen.getByText(`1 / ${total}`)).toBeInTheDocument();
  });

  it("hides Desktop/Mobile toggle when only one orientation exists and shows it when both exist", () => {
    const gharzo = projectsData.find((p) => p.id === "gharzo-reality");
    const { unmount } = render(<ProjectGallery project={gharzo} />);
    expect(screen.queryByRole("group", { name: "Screenshot device view" })).not.toBeInTheDocument();
    unmount();

    const mixedProject = {
      id: "mixed-device-project",
      title: "Mixed App",
      technologies: ["React"]
    };
    render(<ProjectGallery project={mixedProject} />);

    expect(screen.getByRole("group", { name: "Screenshot device view" })).toBeInTheDocument();
    const desktopBtn = screen.getByRole("button", { name: "Desktop" });
    const mobileBtn = screen.getByRole("button", { name: "Mobile" });
    expect(desktopBtn).toHaveAttribute("aria-pressed", "true");
    expect(mobileBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(mobileBtn);
    expect(mobileBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByAltText("Mixed App - mobile feed, mobile view")).toBeInTheDocument();
  });

  it("enforces loginOnly allow-list, renders privacy label, and never references private-assets", () => {
    const campus = projectsData.find((p) => p.id === "campuscloud360");
    const { container } = render(<ProjectGallery project={campus} />);

    expect(
      screen.getByText("Login screen only — dashboard hidden for client privacy")
    ).toBeInTheDocument();

    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBeGreaterThan(0);

    const html = container.innerHTML;
    expect(html).not.toContain("private-assets");
    expect(html).not.toContain("165244");
    expect(html).not.toContain("165300");
    expect(html).not.toContain("165344");
    expect(html).not.toContain("165416");
  });

  it("opens and closes the fullscreen lightbox with Escape and traps focus", () => {
    const gharzo = projectsData.find((p) => p.id === "gharzo-reality");
    render(<ProjectGallery project={gharzo} />);

    const expandButton = screen.getByRole("button", {
      name: /Open fullscreen preview: Gharzo Reality/i
    });
    expandButton.focus();
    fireEvent.click(expandButton);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");

    const closeBtn = screen.getByRole("button", { name: "Close fullscreen viewer" });
    expect(document.activeElement).toBe(closeBtn);

    // Tab wrap test
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(dialog.contains(document.activeElement)).toBe(true);

    // Escape closes and restores focus
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
    expect(document.activeElement).toBe(expandButton);
  });

  it("shows fallback placeholder when an image fails to load", () => {
    const campus = projectsData.find((p) => p.id === "campuscloud360");
    const { container } = render(<ProjectGallery project={campus} />);

    const mainImg = container.querySelector('img[alt*="CampusCloud 360"]');
    expect(mainImg).toBeTruthy();
    fireEvent.error(mainImg);

    expect(screen.getByText("Screenshots could not be loaded.")).toBeInTheDocument();
  });

  it("shows tasteful placeholder for a project with zero images", () => {
    const emptyProject = {
      id: "no-images-project",
      title: "Zero Image Project",
      technologies: ["React.js", "Node.js", "MongoDB"]
    };

    render(<ProjectGallery project={emptyProject} />);

    expect(screen.getByText("Zero Image Project")).toBeInTheDocument();
    expect(screen.getByText("Screenshots coming soon.")).toBeInTheDocument();
    expect(screen.getByText("React.js")).toBeInTheDocument();
    expect(screen.getByText("Node.js")).toBeInTheDocument();
  });
});
