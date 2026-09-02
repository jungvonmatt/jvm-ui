import { defineConfig } from "tsup";

const entries = [
  "src/index.ts",
  "src/lib/utils.ts",
  "src/ui/index.ts",
  "src/ui/{Badge,Button,Card,Checkbox,ColorField,DropdownMenu,Field,IconButton,Input,Logo,SelectableCard,Select,Textarea,Toggle,ToggleGroup}.tsx",
];

export default defineConfig([
  {
    entry: entries,
    bundle: false,
    format: ["esm"],
    dts: true,
    sourcemap: true,
    clean: false,
    external: ["react", "react-dom"],
  },
  {
    entry: ["src/index.ts"],
    format: ["cjs"],
    dts: {
      entry: "src/index.ts",
    },
    sourcemap: true,
    clean: false,
    external: ["react", "react-dom"],
  },
]);
