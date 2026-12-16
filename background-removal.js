import { removeBackground } from "@imgly/background-removal";

window.DarkForgeAI = {
  async removeBackground(imageBlob) {
    console.log("Starting AI background removal...");

    const result = await removeBackground(imageBlob, {
      model: "isnet_fp16",
      device: "cpu",
      debug: true,
    });

    console.log("AI background removal completed.");

    return URL.createObjectURL(result);
  },
};
