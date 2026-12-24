//import { MindARThree } from "mind-ar/dist/mindar-image-three.prod.js";

export function createMindAR(container) {
  const mindar = new MindARThree({
    container,

    imageTargetSrc: "/assets/markers/christmas-card.mind",

    maxTrack: 1,

    uiLoading: "no",
    uiScanning: "no",
    uiError: "no",
  });

  const anchor = mindar.addAnchor(0);

  return {
    mindar,
    anchor,
  };
}
