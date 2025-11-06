import { ThemeDef } from "@/types/theme";

export type ThemeName = "white" | "gray" | "black";

export const themes: Record<ThemeName, ThemeDef> = {
  white: {
    background: "#FFFFFF",
    text: "#222222",
    button: {
      primary: {
        background: "#BFD98E",
        text: "#476C03",
      },
      secondary: {
        background: "#E3F1C8",
        text: "#334F00",
      },
      neutral: {
        background: "#EDEDED",
        text: "#222222",
      },
    },
    switchIconButton: {
      background: {
        active: "",
        unactive: "",
      },
      icon: "",
    },
    input: {
      background: "#FBFBFB",
      border: "#E0E0E0",
      text: "#222222",
      plaecholder: "#666666",
    },
    checkbox: {
      background: "transparent",
      checked: "#476C03",
      unchecked: "#BBBBBB",
    },
    switch: {
      active: "#476C03",
      unactive: "#555555",
      background: "#FBFBFB",
    },
    card: {
      neutral: {
        background: "#FAFAFA",
        text: {
          title: "#222222",
          default: "#777777",
        },
        border: "#EAE9E9",
      },
      primary: {
        background: "#F5FFE0",
        text: {
          title: "#222222",
          default: "#777777",
        },
        border: "#C4EA7F",
      },
    },
    footer: {
      border: "",
      active: "",
      unactive: "",
      text: "",
    },
    calendar: {
      text: {
        header: "",
        default: "",
        active: "",
      },
    },
    roundIconButton: {
      background: "#EDEDED",
      icon: "#444444",
    },
  },
  gray: {
    background: "",
    text: "",
    button: {
      primary: {
        background: "",
        text: "",
      },
      secondary: {
        background: "",
        text: "",
      },
      neutral: {
        background: "",
        text: "",
      },
    },
    switchIconButton: {
      background: {
        active: "",
        unactive: "",
      },
      icon: "",
    },
    input: {
      background: "",
      border: "",
      text: "",
      plaecholder: "",
    },
    checkbox: {
      background: "",
      checked: "",
      unchecked: "",
    },
    switch: {
      active: "",
      unactive: "",
      background: "",
    },
    card: {
      primary: {
        background: "",
        text: {
          title: "",
          default: "",
        },
        border: "",
      },
      neutral: {
        background: "",
        text: {
          title: "",
          default: "",
        },
        border: "",
      },
    },
    footer: {
      border: "",
      active: "",
      unactive: "",
      text: "",
    },
    calendar: {
      text: {
        header: "",
        default: "",
        active: "",
      },
    },
    roundIconButton: {
      background: "",
      icon: "",
    },
  },
  black: {
    background: "",
    text: "",
    button: {
      primary: {
        background: "",
        text: "",
      },
      secondary: {
        background: "",
        text: "",
      },
      neutral: {
        background: "",
        text: "",
      },
    },
    switchIconButton: {
      background: {
        active: "",
        unactive: "",
      },
      icon: "",
    },
    input: {
      background: "",
      border: "",
      text: "",
      plaecholder: "",
    },
    checkbox: {
      background: "",
      checked: "",
      unchecked: "",
    },
    switch: {
      active: "",
      unactive: "",
      background: "",
    },
    card: {
      primary: {
        background: "",
        text: {
          title: "",
          default: "",
        },
        border: "",
      },
      neutral: {
        background: "",
        text: {
          title: "",
          default: "",
        },
        border: "",
      },
    },
    footer: {
      border: "",
      active: "",
      unactive: "",
      text: "",
    },
    calendar: {
      text: {
        header: "",
        default: "",
        active: "",
      },
    },
    roundIconButton: {
      background: "",
      icon: "",
    },
  },
};

export const tagColor: Array<string> = [];
