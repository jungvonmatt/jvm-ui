import { defineConfig } from "tsup";

const entries = [
  "src/index.ts",
  "src/lib/utils.ts",
  "src/ui/index.ts",
  "src/ui/{AlertDialog,AppSwitcher,Avatar,Badge,Button,Card,Checkbox,ColorField,Combobox,Command,Container,Dialog,DropdownMenu,Field,FilterBar,FilterChip,Header,HelpTooltip,IconButton,Input,Logo,Navigation,PageHeader,RadioGroup,SearchInput,SelectableCard,Select,Table,Textarea,Toast,Toggle,ToggleGroup,Tooltip,UserMenu}.tsx",
];

export default defineConfig([
  {
    entry: entries,
    bundle: false,
    format: ["esm"],
    sourcemap: true,
    clean: true,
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
