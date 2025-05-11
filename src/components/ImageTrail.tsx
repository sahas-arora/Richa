
// import { useRef, useEffect, ReactNode, MouseEvent, TouchEvent } from "react";
// import { gsap } from "gsap";

// import "../sass/components/imageTrail.scss";

// function lerp(a, b, n) {
//   return (1 - n) * a + n * b;
// }

// function getLocalPointerPos(e, rect) {
//   let clientX = 0,
//     clientY = 0;
//   if (e.touches && e.touches.length > 0) {
//     clientX = e.touches[0].clientX;
//     clientY = e.touches[0].clientY;
//   } else {
//     clientX = e.clientX;
//     clientY = e.clientY;
//   }
//   return {
//     x: clientX - rect.left,
//     y: clientY - rect.top,
//   };
// }
// function getMouseDistance(p1, p2) {
//   const dx = p1.x - p2.x;
//   const dy = p1.y - p2.y;
//   return Math.hypot(dx, dy);
// }

// class ImageItem {
//   DOM = { el: null, inner: null };
//   defaultStyle = { scale: 1, x: 0, y: 0, opacity: 0 };
//   rect = null;

//   constructor(DOM_el) {
//     this.DOM.el = DOM_el;
//     this.DOM.inner = this.DOM.el.querySelector(".content__img-inner");
//     this.getRect();
//     this.initEvents();
//   }
//   initEvents() {
//     this.resize = () => {
//       gsap.set(this.DOM.el, this.defaultStyle);
//       this.getRect();
//     };
//     window.addEventListener("resize", this.resize);
//   }
//   getRect() {
//     this.rect = this.DOM.el.getBoundingClientRect();
//   }
// }

// class ImageTrailVariant2 {

//   container: HTMLElement;
//   DOM: { el: HTMLElement };
//   images: ImageItem[];
//   imagesTotal: number;
//   imgPosition: number;
//   zIndexVal: number;
//   activeImagesCount: number;
//   isIdle: boolean;
//   threshold: number;

//   mousePos: { x: number; y: number };
//   lastMousePos: { x: number; y: number };
//   cacheMousePos: { x: number; y: number };
//   constructor(container: HTMLElement) {
//     this.container = container;
//     this.DOM = { el: container };
//     this.images = [...container.querySelectorAll(".content__img")].map(
//       (img) => new ImageItem(img)
//     );
//     this.imagesTotal = this.images.length;
//     this.imgPosition = 0;
//     this.zIndexVal = 1;
//     this.activeImagesCount = 0;
//     this.isIdle = true;
//     this.threshold = 80;

//     this.mousePos = { x: 0, y: 0 };
//     this.lastMousePos = { x: 0, y: 0 };
//     this.cacheMousePos = { x: 0, y: 0 };

//     const handlePointerMove = (ev: MouseEvent | TouchEvent) => {
//       const rect = container.getBoundingClientRect();
//       this.mousePos = getLocalPointerPos(ev, rect);
//     };
//     container.addEventListener("mousemove", handlePointerMove);
//     container.addEventListener("touchmove", handlePointerMove);

//     const initRender = (ev: MouseEvent | TouchEvent) => {
//       const rect = container.getBoundingClientRect();
//       this.mousePos = getLocalPointerPos(ev, rect);
//       this.cacheMousePos = { ...this.mousePos };

//       requestAnimationFrame(() => this.render());

//       container.removeEventListener("mousemove", initRender);
//       container.removeEventListener("touchmove", initRender);
//     };
//     container.addEventListener("mousemove", initRender);
//     container.addEventListener("touchmove", initRender);
//   }

//   render() {
//     const distance = getMouseDistance(this.mousePos, this.lastMousePos);
//     this.cacheMousePos.x = lerp(this.cacheMousePos.x, this.mousePos.x, 0.1);
//     this.cacheMousePos.y = lerp(this.cacheMousePos.y, this.mousePos.y, 0.1);

//     if (distance > this.threshold) {
//       this.showNextImage();
//       this.lastMousePos = { ...this.mousePos };
//     }
//     if (this.isIdle && this.zIndexVal !== 1) {
//       this.zIndexVal = 1;
//     }
//     requestAnimationFrame(() => this.render());
//   }

//   showNextImage() {
//     ++this.zIndexVal;
//     this.imgPosition =
//       this.imgPosition < this.imagesTotal - 1 ? this.imgPosition + 1 : 0;
//     const img = this.images[this.imgPosition];

//     if (!img.rect) return; // skip if rect is null


//     gsap.killTweensOf(img.DOM.el);
//     gsap
//       .timeline({
//         onStart: () => this.onImageActivated(),
//         onComplete: () => this.onImageDeactivated(),
//       })
//       .fromTo(
//         img.DOM.el,
//         {
//           opacity: 1,
//           scale: 0,
//           zIndex: this.zIndexVal,

//           x: this.cacheMousePos.x - img.rect.width / 2,
//           y: this.cacheMousePos.y - img.rect.height / 2,
//         },
//         {
//           duration: 0.4,
//           ease: "power1",
//           scale: 1,
//           x: this.mousePos.x - img.rect.width / 2,
//           y: this.mousePos.y - img.rect.height / 2,
//         },
//         0
//       )
//       .fromTo(
//         img.DOM.inner,
//         {
//           scale: 2.8,
//           filter: "brightness(250%)",
//         },
//         {
//           duration: 0.4,
//           ease: "power1",
//           scale: 1,
//           filter: "brightness(100%)",
//         },
//         0
//       )
//       .to(
//         img.DOM.el,
//         {
//           duration: 0.4,
//           ease: "power2",
//           opacity: 0,
//           scale: 0.2,
//         },
//         0.45
//       );
//   }

//   onImageActivated() {
//     this.activeImagesCount++;
//     this.isIdle = false;
//   }
//   onImageDeactivated() {
//     this.activeImagesCount--;
//     if (this.activeImagesCount === 0) this.isIdle = true;
//   }
// }

// // const variantMap = {
// //   2: ImageTrailVariant2,
// // };

// export default function ImageTrail({
//   items = [],
//   variant = 1,
//   children = <></>,
// }: {
//   items: string[];
//   variant: number;
//   children: ReactNode
// }) {
//   const containerRef = useRef(null);

//   useEffect(() => {
//     if (!containerRef.current) return;

//     // const Cls = variantMap[variant] || variantMap[1];
//     new ImageTrailVariant2(containerRef.current);
//   }, [variant, items]);

//   return (
//     <div className="content" ref={containerRef}>
//       {items.map((url, i) => (
//         <div className="content__img" key={i}>
//           <div
//             className="content__img-inner"
//             style={{ backgroundImage: `url(${url})` }}
//           />
//         </div>
//       ))}
//       <div className="content__reveal">{children}</div>
//     </div>
//   );
// }


import { useRef, useEffect, ReactNode } from "react";
import { gsap } from "gsap";

import "../sass/components/imageTrail.scss";

function lerp(a: number, b: number, n: number) {
  return (1 - n) * a + n * b;
}

function getLocalPointerPos(e: MouseEvent | Touch, rect: DOMRect) {
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
  };
}

function getMouseDistance(p1: { x: number; y: number }, p2: { x: number; y: number }) {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  return Math.hypot(dx, dy);
}

class ImageItem {
  DOM: { el: HTMLElement | null; inner: HTMLElement | null } = { el: null, inner: null };
  defaultStyle = { scale: 1, x: 0, y: 0, opacity: 0 };
  rect: DOMRect | null = null;
  resize: () => void;

  constructor(DOM_el: HTMLElement) {
    this.DOM.el = DOM_el;
    this.DOM.inner = this.DOM.el.querySelector(".content__img-inner");
    this.getRect();
    this.resize = () => {
      gsap.set(this.DOM.el, this.defaultStyle);
      this.getRect();
    };
    window.addEventListener("resize", this.resize);
  }

  getRect() {
    if (this.DOM.el) {
      this.rect = this.DOM.el.getBoundingClientRect();
    }
  }
}

class ImageTrailVariant2 {
  container: HTMLElement;
  DOM: { el: HTMLElement };
  images: ImageItem[];
  imagesTotal: number;
  imgPosition: number;
  zIndexVal: number;
  activeImagesCount: number;
  isIdle: boolean;
  threshold: number;
  mousePos: { x: number; y: number };
  lastMousePos: { x: number; y: number };
  cacheMousePos: { x: number; y: number };

  constructor(container: HTMLElement) {
    this.container = container;
    this.DOM = { el: container };
    this.images = [...container.querySelectorAll(".content__img")].map(
      (img) => new ImageItem(img as HTMLElement)
    );
    this.imagesTotal = this.images.length;
    this.imgPosition = 0;
    this.zIndexVal = 1;
    this.activeImagesCount = 0;
    this.isIdle = true;
    this.threshold = 80;

    this.mousePos = { x: 0, y: 0 };
    this.lastMousePos = { x: 0, y: 0 };
    this.cacheMousePos = { x: 0, y: 0 };

    const handlePointerMove: EventListener = (ev) => {
      const rect = container.getBoundingClientRect();
      if (ev instanceof TouchEvent && ev.touches[0]) {
        this.mousePos = getLocalPointerPos(ev.touches[0], rect);
      } else if (ev instanceof MouseEvent) {
        this.mousePos = getLocalPointerPos(ev, rect);
      }
    };

    const initRender: EventListener = (ev) => {
      const rect = container.getBoundingClientRect();
      if (ev instanceof TouchEvent && ev.touches[0]) {
        this.mousePos = getLocalPointerPos(ev.touches[0], rect);
      } else if (ev instanceof MouseEvent) {
        this.mousePos = getLocalPointerPos(ev, rect);
      }
      this.cacheMousePos = { ...this.mousePos };

      requestAnimationFrame(() => this.render());

      container.removeEventListener("mousemove", initRender);
      container.removeEventListener("touchmove", initRender);
    };

    container.addEventListener("mousemove", handlePointerMove);
    container.addEventListener("touchmove", handlePointerMove);

    container.addEventListener("mousemove", initRender);
    container.addEventListener("touchmove", initRender);
  }

  render() {
    const distance = getMouseDistance(this.mousePos, this.lastMousePos);
    this.cacheMousePos.x = lerp(this.cacheMousePos.x, this.mousePos.x, 0.1);
    this.cacheMousePos.y = lerp(this.cacheMousePos.y, this.mousePos.y, 0.1);

    if (distance > this.threshold) {
      this.showNextImage();
      this.lastMousePos = { ...this.mousePos };
    }
    if (this.isIdle && this.zIndexVal !== 1) {
      this.zIndexVal = 1;
    }
    requestAnimationFrame(() => this.render());
  }

  showNextImage() {
    ++this.zIndexVal;
    this.imgPosition =
      this.imgPosition < this.imagesTotal - 1 ? this.imgPosition + 1 : 0;
    const img = this.images[this.imgPosition];
    if (!img.rect || !img.DOM.el || !img.DOM.inner) return;

    gsap.killTweensOf(img.DOM.el);
    gsap
      .timeline({
        onStart: () => this.onImageActivated(),
        onComplete: () => this.onImageDeactivated(),
      })
      .fromTo(
        img.DOM.el,
        {
          opacity: 1,
          scale: 0,
          zIndex: this.zIndexVal,
          x: this.cacheMousePos.x - img.rect.width / 2,
          y: this.cacheMousePos.y - img.rect.height / 2,
        },
        {
          duration: 0.4,
          ease: "power1",
          scale: 1,
          x: this.mousePos.x - img.rect.width / 2,
          y: this.mousePos.y - img.rect.height / 2,
        },
        0
      )
      .fromTo(
        img.DOM.inner,
        {
          scale: 2.8,
          filter: "brightness(250%)",
        },
        {
          duration: 0.4,
          ease: "power1",
          scale: 1,
          filter: "brightness(100%)",
        },
        0
      )
      .to(
        img.DOM.el,
        {
          duration: 0.4,
          ease: "power2",
          opacity: 0,
          scale: 0.2,
        },
        0.45
      );
  }

  onImageActivated() {
    this.activeImagesCount++;
    this.isIdle = false;
  }
  onImageDeactivated() {
    this.activeImagesCount--;
    if (this.activeImagesCount === 0) this.isIdle = true;
  }
}

export default function ImageTrail({
  items = [],
  variant = 1,
  children = <></>,
}: {
  items: string[];
  variant: number;
  children: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    new ImageTrailVariant2(containerRef.current);
  }, [variant, items]);

  return (
    <div className="content" ref={containerRef}>
      {items.map((url, i) => (
        <div className="content__img" key={i}>
          <div
            className="content__img-inner"
            style={{ backgroundImage: `url(${url})` }}
          />
        </div>
      ))}
      <div className="content__reveal">{children}</div>
    </div>
  );
}