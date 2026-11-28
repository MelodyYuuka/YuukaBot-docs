import ChatExample from "./components/ChatExample.vue";
import FunctionCatalog from "./components/FunctionCatalog.vue";
import GroupLink from "./components/group_link.js"
import { defineClientConfig } from "vuepress/client";
import functionRedirects from "@temp/function-redirects.js";
import { setupTransparentNavbar } from "vuepress-theme-hope/presets/transparentNavbar.js";

export default defineClientConfig({
  enhance: ({ app, router }) => {
    for (const [oldPath, destination] of Object.entries(
      functionRedirects as Record<string, string>,
    )) {
      router.addRoute({
        path: oldPath,
        redirect: (to) => ({ path: destination, query: to.query, hash: to.hash }),
      });
    }
    app.component("GroupLink", GroupLink);
    app.component("ChatExample", ChatExample);
    app.component("FunctionCatalog", FunctionCatalog);
  },
  // setup: () => {
  //   setupTransparentNavbar({ type: "all", light: "#333", dark: "#bbb" });
  // },
});