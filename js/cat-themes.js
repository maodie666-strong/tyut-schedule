// 自动从 17 张小猫图片提取的边缘色扩图 + 日/夜间双套协调配色主题
export const CAT_THEMES = [
  {
    "id": "cat-01",
    "name": "小猫 #1",
    "image": "./assets/cats/cat-01.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#e7d7cf",
        "--cat-edge-mid": "#f1e9e5",
        "--cat-edge-bottom": "#fbfbfc",
        "--bg-page": "#f1e9e5",
        "--bg-surface": "rgba(249, 246, 244, 0.72)",
        "--bg-surface-strong": "rgba(251, 249, 248, 0.84)",
        "--bg-subtle": "rgba(241, 232, 227, 0.78)",
        "--bg-elevated": "rgba(251, 249, 248, 0.95)",
        "--text-primary": "#281f19",
        "--text-secondary": "#5a483e",
        "--text-muted": "#7a665c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(198, 179, 168, 0.52)",
        "--border-grid": "rgba(191, 148, 125, 0.26)",
        "--accent": "#97684e",
        "--accent-soft": "rgba(234, 221, 214, 0.85)",
        "--today-highlight": "rgba(178, 132, 106, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#6e5d53",
        "--course-inactive-border": "rgba(193, 180, 173, 0.50)",
        "--theme-meta": "#e7d7cf"
      },
      "courses": [
        {
          "rgb": "240, 232, 228",
          "fg": "#492c1c",
          "border": "rgba(194, 160, 142, 0.72)"
        },
        {
          "rgb": "241, 238, 227",
          "fg": "#4b401a",
          "border": "rgba(198, 184, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 229",
          "fg": "#491c1f",
          "border": "rgba(194, 142, 145, 0.72)"
        },
        {
          "rgb": "238, 241, 227",
          "fg": "#3f4b1a",
          "border": "rgba(183, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 235",
          "fg": "#491c35",
          "border": "rgba(194, 142, 170, 0.72)"
        },
        {
          "rgb": "229, 241, 227",
          "fg": "#214b1a",
          "border": "rgba(146, 198, 137, 0.72)"
        },
        {
          "rgb": "239, 228, 240",
          "fg": "#451c49",
          "border": "rgba(189, 142, 194, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#b4a7a1",
        "--cat-edge-mid": "#bbb5b2",
        "--cat-edge-bottom": "#c3c3c4",
        "--bg-page": "#bbb5b2",
        "--bg-surface": "rgba(41, 30, 25, 0.74)",
        "--bg-surface-strong": "rgba(37, 28, 23, 0.86)",
        "--bg-subtle": "rgba(64, 47, 37, 0.80)",
        "--bg-elevated": "rgba(43, 33, 27, 0.96)",
        "--text-primary": "#f1efed",
        "--text-secondary": "#c7c0bb",
        "--text-muted": "#aaa19b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(143, 116, 100, 0.36)",
        "--border-grid": "rgba(210, 202, 197, 0.16)",
        "--accent": "#cca48e",
        "--accent-soft": "rgba(94, 64, 48, 0.78)",
        "--today-highlight": "rgba(189, 149, 127, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb5b1",
        "--course-inactive-border": "rgba(160, 144, 135, 0.35)",
        "--theme-meta": "#251c17"
      },
      "courses": [
        {
          "rgb": "72, 51, 39",
          "fg": "#f0e8e4",
          "border": "rgba(176, 133, 109, 0.50)"
        },
        {
          "rgb": "75, 66, 36",
          "fg": "#f1eee3",
          "border": "rgba(182, 164, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 41",
          "fg": "#f0e4e5",
          "border": "rgba(176, 109, 113, 0.50)"
        },
        {
          "rgb": "65, 75, 36",
          "fg": "#eef1e3",
          "border": "rgba(162, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 57",
          "fg": "#f0e4eb",
          "border": "rgba(176, 109, 145, 0.50)"
        },
        {
          "rgb": "42, 75, 36",
          "fg": "#e5f1e3",
          "border": "rgba(114, 182, 103, 0.50)"
        },
        {
          "rgb": "70, 39, 72",
          "fg": "#efe4f0",
          "border": "rgba(170, 109, 176, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-02",
    "name": "小猫 #2",
    "image": "./assets/cats/cat-02.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#cecbc9",
        "--cat-edge-mid": "#e5e3e1",
        "--cat-edge-bottom": "#fcfbfa",
        "--bg-page": "#e5e3e1",
        "--bg-surface": "rgba(249, 247, 245, 0.72)",
        "--bg-surface-strong": "rgba(251, 249, 248, 0.84)",
        "--bg-subtle": "rgba(240, 233, 229, 0.78)",
        "--bg-elevated": "rgba(251, 249, 248, 0.95)",
        "--text-primary": "#282019",
        "--text-secondary": "#5a4b3e",
        "--text-muted": "#7a6a5c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(198, 181, 168, 0.52)",
        "--border-grid": "rgba(184, 156, 131, 0.26)",
        "--accent": "#976d4e",
        "--accent-soft": "rgba(234, 223, 214, 0.85)",
        "--today-highlight": "rgba(178, 138, 106, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#6b6056",
        "--course-inactive-border": "rgba(191, 183, 175, 0.50)",
        "--theme-meta": "#cecbc9"
      },
      "courses": [
        {
          "rgb": "240, 233, 228",
          "fg": "#49301c",
          "border": "rgba(194, 164, 142, 0.72)"
        },
        {
          "rgb": "241, 239, 227",
          "fg": "#4b441a",
          "border": "rgba(198, 189, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 228",
          "fg": "#491d1c",
          "border": "rgba(194, 142, 142, 0.72)"
        },
        {
          "rgb": "236, 241, 227",
          "fg": "#3b4b1a",
          "border": "rgba(178, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 234",
          "fg": "#491c31",
          "border": "rgba(194, 142, 166, 0.72)"
        },
        {
          "rgb": "228, 241, 227",
          "fg": "#1d4b1a",
          "border": "rgba(142, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 240",
          "fg": "#491c49",
          "border": "rgba(193, 142, 194, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#a09e9c",
        "--cat-edge-mid": "#b2b1af",
        "--cat-edge-bottom": "#c4c3c3",
        "--bg-page": "#b2b1af",
        "--bg-surface": "rgba(41, 32, 25, 0.74)",
        "--bg-surface-strong": "rgba(37, 30, 23, 0.86)",
        "--bg-subtle": "rgba(64, 49, 37, 0.80)",
        "--bg-elevated": "rgba(43, 35, 27, 0.96)",
        "--text-primary": "#f1efed",
        "--text-secondary": "#c7c1bb",
        "--text-muted": "#aaa29b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(143, 119, 100, 0.36)",
        "--border-grid": "rgba(210, 203, 197, 0.16)",
        "--accent": "#cca98e",
        "--accent-soft": "rgba(94, 68, 48, 0.78)",
        "--today-highlight": "rgba(189, 153, 127, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb7b1",
        "--course-inactive-border": "rgba(160, 147, 135, 0.35)",
        "--theme-meta": "#251e17"
      },
      "courses": [
        {
          "rgb": "72, 53, 39",
          "fg": "#f0e9e4",
          "border": "rgba(176, 138, 109, 0.50)"
        },
        {
          "rgb": "75, 69, 36",
          "fg": "#f1efe3",
          "border": "rgba(182, 170, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 39",
          "fg": "#f0e4e4",
          "border": "rgba(176, 110, 109, 0.50)"
        },
        {
          "rgb": "62, 75, 36",
          "fg": "#ecf1e3",
          "border": "rgba(155, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 54",
          "fg": "#f0e4ea",
          "border": "rgba(176, 109, 140, 0.50)"
        },
        {
          "rgb": "39, 75, 36",
          "fg": "#e4f1e3",
          "border": "rgba(108, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 72",
          "fg": "#f0e4f0",
          "border": "rgba(176, 109, 176, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-03",
    "name": "小猫 #3",
    "image": "./assets/cats/cat-03.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#888d95",
        "--cat-edge-mid": "#656060",
        "--cat-edge-bottom": "#42332c",
        "--bg-page": "#656060",
        "--bg-surface": "rgba(248, 246, 245, 0.72)",
        "--bg-surface-strong": "rgba(250, 249, 248, 0.84)",
        "--bg-subtle": "rgba(238, 233, 230, 0.78)",
        "--bg-elevated": "rgba(250, 249, 248, 0.95)",
        "--text-primary": "#271e1a",
        "--text-secondary": "#5a463e",
        "--text-muted": "#7a645c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(198, 179, 168, 0.52)",
        "--border-grid": "rgba(177, 149, 138, 0.26)",
        "--accent": "#97684e",
        "--accent-soft": "rgba(234, 221, 214, 0.85)",
        "--today-highlight": "rgba(178, 133, 106, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#685d59",
        "--course-inactive-border": "rgba(189, 180, 177, 0.50)",
        "--theme-meta": "#888d95"
      },
      "courses": [
        {
          "rgb": "240, 232, 228",
          "fg": "#492d1c",
          "border": "rgba(194, 161, 142, 0.72)"
        },
        {
          "rgb": "241, 238, 227",
          "fg": "#4b411a",
          "border": "rgba(198, 185, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 229",
          "fg": "#491c1e",
          "border": "rgba(194, 142, 145, 0.72)"
        },
        {
          "rgb": "237, 241, 227",
          "fg": "#3e4b1a",
          "border": "rgba(182, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 235",
          "fg": "#491c34",
          "border": "rgba(194, 142, 170, 0.72)"
        },
        {
          "rgb": "229, 241, 227",
          "fg": "#204b1a",
          "border": "rgba(146, 198, 137, 0.72)"
        },
        {
          "rgb": "239, 228, 240",
          "fg": "#461c49",
          "border": "rgba(190, 142, 194, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#6a6d74",
        "--cat-edge-mid": "#4e4a4a",
        "--cat-edge-bottom": "#332722",
        "--bg-page": "#4e4a4a",
        "--bg-surface": "rgba(39, 30, 26, 0.74)",
        "--bg-surface-strong": "rgba(36, 27, 24, 0.86)",
        "--bg-subtle": "rgba(61, 48, 40, 0.80)",
        "--bg-elevated": "rgba(42, 32, 28, 0.96)",
        "--text-primary": "#f1eeed",
        "--text-secondary": "#c7bebb",
        "--text-muted": "#aa9f9b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(143, 116, 100, 0.36)",
        "--border-grid": "rgba(210, 201, 197, 0.16)",
        "--accent": "#cca58e",
        "--accent-soft": "rgba(94, 65, 48, 0.78)",
        "--today-highlight": "rgba(189, 149, 127, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb4b1",
        "--course-inactive-border": "rgba(160, 141, 135, 0.35)",
        "--theme-meta": "#241b18"
      },
      "courses": [
        {
          "rgb": "72, 51, 39",
          "fg": "#f0e8e4",
          "border": "rgba(176, 133, 109, 0.50)"
        },
        {
          "rgb": "75, 67, 36",
          "fg": "#f1eee3",
          "border": "rgba(182, 165, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 41",
          "fg": "#f0e4e5",
          "border": "rgba(176, 109, 112, 0.50)"
        },
        {
          "rgb": "65, 75, 36",
          "fg": "#edf1e3",
          "border": "rgba(161, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 57",
          "fg": "#f0e4eb",
          "border": "rgba(176, 109, 145, 0.50)"
        },
        {
          "rgb": "41, 75, 36",
          "fg": "#e5f1e3",
          "border": "rgba(114, 182, 103, 0.50)"
        },
        {
          "rgb": "70, 39, 72",
          "fg": "#efe4f0",
          "border": "rgba(171, 109, 176, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-04",
    "name": "小猫 #4",
    "image": "./assets/cats/cat-04.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#fefefe",
        "--cat-edge-mid": "#fefefe",
        "--cat-edge-bottom": "#fefefe",
        "--bg-page": "#fefefe",
        "--bg-surface": "rgba(248, 245, 245, 0.72)",
        "--bg-surface-strong": "rgba(250, 248, 248, 0.84)",
        "--bg-subtle": "rgba(234, 230, 238, 0.78)",
        "--bg-elevated": "rgba(250, 248, 248, 0.95)",
        "--text-primary": "#271b1b",
        "--text-secondary": "#5a3e3e",
        "--text-muted": "#7a5c5c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(181, 168, 198, 0.52)",
        "--border-grid": "rgba(175, 140, 140, 0.26)",
        "--accent": "#6c4d98",
        "--accent-soft": "rgba(222, 214, 234, 0.85)",
        "--today-highlight": "rgba(136, 105, 179, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#675959",
        "--course-inactive-border": "rgba(188, 178, 178, 0.50)",
        "--theme-meta": "#fefefe"
      },
      "courses": [
        {
          "rgb": "233, 228, 240",
          "fg": "#2f1c49",
          "border": "rgba(164, 141, 195, 0.72)"
        },
        {
          "rgb": "239, 227, 241",
          "fg": "#44194c",
          "border": "rgba(189, 137, 199, 0.72)"
        },
        {
          "rgb": "228, 228, 240",
          "fg": "#1c1c49",
          "border": "rgba(141, 141, 195, 0.72)"
        },
        {
          "rgb": "241, 227, 237",
          "fg": "#4c193c",
          "border": "rgba(199, 137, 179, 0.72)"
        },
        {
          "rgb": "228, 234, 240",
          "fg": "#1c3249",
          "border": "rgba(141, 167, 195, 0.72)"
        },
        {
          "rgb": "241, 227, 228",
          "fg": "#4c191d",
          "border": "rgba(199, 137, 142, 0.72)"
        },
        {
          "rgb": "228, 240, 240",
          "fg": "#1c4948",
          "border": "rgba(141, 195, 194, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#c6c6c6",
        "--cat-edge-mid": "#c6c6c6",
        "--cat-edge-bottom": "#c6c6c6",
        "--bg-page": "#c6c6c6",
        "--bg-surface": "rgba(39, 27, 27, 0.74)",
        "--bg-surface-strong": "rgba(36, 25, 25, 0.86)",
        "--bg-subtle": "rgba(49, 41, 60, 0.80)",
        "--bg-elevated": "rgba(42, 29, 29, 0.96)",
        "--text-primary": "#f1eded",
        "--text-secondary": "#c7bbbb",
        "--text-muted": "#aa9b9b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(118, 100, 144, 0.36)",
        "--border-grid": "rgba(210, 197, 197, 0.16)",
        "--accent": "#a88dcd",
        "--accent-soft": "rgba(67, 47, 94, 0.78)",
        "--today-highlight": "rgba(153, 126, 189, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb1b1",
        "--course-inactive-border": "rgba(160, 135, 135, 0.35)",
        "--theme-meta": "#241919"
      },
      "courses": [
        {
          "rgb": "53, 38, 73",
          "fg": "#e9e4f0",
          "border": "rgba(137, 108, 177, 0.50)"
        },
        {
          "rgb": "69, 36, 76",
          "fg": "#efe3f1",
          "border": "rgba(170, 102, 182, 0.50)"
        },
        {
          "rgb": "38, 38, 73",
          "fg": "#e4e4f0",
          "border": "rgba(108, 108, 177, 0.50)"
        },
        {
          "rgb": "76, 36, 63",
          "fg": "#f1e3ed",
          "border": "rgba(182, 102, 157, 0.50)"
        },
        {
          "rgb": "38, 55, 73",
          "fg": "#e4eaf0",
          "border": "rgba(108, 141, 177, 0.50)"
        },
        {
          "rgb": "76, 36, 39",
          "fg": "#f1e3e4",
          "border": "rgba(182, 102, 108, 0.50)"
        },
        {
          "rgb": "38, 73, 72",
          "fg": "#e4f0f0",
          "border": "rgba(108, 177, 176, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-05",
    "name": "小猫 #5",
    "image": "./assets/cats/cat-05.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#030302",
        "--cat-edge-mid": "#060605",
        "--cat-edge-bottom": "#090a08",
        "--bg-page": "#060605",
        "--bg-surface": "rgba(244, 249, 246, 0.72)",
        "--bg-surface-strong": "rgba(248, 251, 249, 0.84)",
        "--bg-subtle": "rgba(238, 241, 227, 0.78)",
        "--bg-elevated": "rgba(248, 251, 249, 0.95)",
        "--text-primary": "#19281e",
        "--text-secondary": "#3e5a47",
        "--text-muted": "#5c7a66",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(198, 208, 158, 0.52)",
        "--border-grid": "rgba(125, 191, 147, 0.26)",
        "--accent": "#83992d",
        "--accent-soft": "rgba(234, 240, 207, 0.85)",
        "--today-highlight": "rgba(179, 203, 82, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#536e5c",
        "--course-inactive-border": "rgba(173, 193, 180, 0.50)",
        "--theme-meta": "#030302"
      },
      "courses": [
        {
          "rgb": "240, 244, 224",
          "fg": "#445015",
          "border": "rgba(193, 209, 126, 0.72)"
        },
        {
          "rgb": "232, 244, 224",
          "fg": "#2b5015",
          "border": "rgba(158, 209, 126, 0.72)"
        },
        {
          "rgb": "244, 240, 224",
          "fg": "#504315",
          "border": "rgba(209, 191, 126, 0.72)"
        },
        {
          "rgb": "224, 244, 226",
          "fg": "#15501b",
          "border": "rgba(126, 209, 135, 0.72)"
        },
        {
          "rgb": "244, 230, 224",
          "fg": "#502715",
          "border": "rgba(209, 151, 126, 0.72)"
        },
        {
          "rgb": "224, 244, 238",
          "fg": "#15503e",
          "border": "rgba(126, 209, 184, 0.72)"
        },
        {
          "rgb": "244, 224, 229",
          "fg": "#501523",
          "border": "rgba(209, 126, 146, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#020201",
        "--cat-edge-mid": "#040403",
        "--cat-edge-bottom": "#070706",
        "--bg-page": "#040403",
        "--bg-surface": "rgba(25, 41, 30, 0.74)",
        "--bg-surface-strong": "rgba(23, 37, 28, 0.86)",
        "--bg-subtle": "rgba(58, 64, 37, 0.80)",
        "--bg-elevated": "rgba(27, 43, 33, 0.96)",
        "--text-primary": "#edf1ef",
        "--text-secondary": "#bbc7bf",
        "--text-muted": "#9baaa0",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(144, 158, 86, 0.36)",
        "--border-grid": "rgba(197, 210, 201, 0.16)",
        "--accent": "#c3d86d",
        "--accent-soft": "rgba(94, 109, 32, 0.78)",
        "--today-highlight": "rgba(189, 210, 105, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#b1bdb5",
        "--course-inactive-border": "rgba(135, 160, 143, 0.35)",
        "--theme-meta": "#17251c"
      },
      "courses": [
        {
          "rgb": "70, 79, 32",
          "fg": "#f0f3e1",
          "border": "rgba(175, 196, 88, 0.50)"
        },
        {
          "rgb": "50, 79, 32",
          "fg": "#e8f3e1",
          "border": "rgba(129, 196, 88, 0.50)"
        },
        {
          "rgb": "79, 69, 32",
          "fg": "#f3efe1",
          "border": "rgba(196, 172, 88, 0.50)"
        },
        {
          "rgb": "32, 79, 37",
          "fg": "#e1f3e3",
          "border": "rgba(88, 196, 99, 0.50)"
        },
        {
          "rgb": "79, 46, 32",
          "fg": "#f3e6e1",
          "border": "rgba(196, 121, 88, 0.50)"
        },
        {
          "rgb": "32, 79, 65",
          "fg": "#e1f3ee",
          "border": "rgba(88, 196, 164, 0.50)"
        },
        {
          "rgb": "79, 32, 43",
          "fg": "#f3e1e5",
          "border": "rgba(196, 88, 114, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-07",
    "name": "小猫 #6",
    "image": "./assets/cats/cat-07.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#c4c4c3",
        "--cat-edge-mid": "#a09ea1",
        "--cat-edge-bottom": "#7c797f",
        "--bg-page": "#a09ea1",
        "--bg-surface": "rgba(246, 247, 248, 0.72)",
        "--bg-surface-strong": "rgba(249, 249, 250, 0.84)",
        "--bg-subtle": "rgba(237, 234, 231, 0.78)",
        "--bg-elevated": "rgba(249, 249, 250, 0.95)",
        "--text-primary": "#1b1f26",
        "--text-secondary": "#404958",
        "--text-muted": "#5c677a",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(198, 182, 168, 0.52)",
        "--border-grid": "rgba(142, 154, 173, 0.26)",
        "--accent": "#97704e",
        "--accent-soft": "rgba(234, 223, 214, 0.85)",
        "--today-highlight": "rgba(178, 140, 106, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#5a5f67",
        "--course-inactive-border": "rgba(179, 182, 188, 0.50)",
        "--theme-meta": "#c4c4c3"
      },
      "courses": [
        {
          "rgb": "240, 234, 228",
          "fg": "#49311c",
          "border": "rgba(194, 166, 142, 0.72)"
        },
        {
          "rgb": "241, 240, 227",
          "fg": "#4b461a",
          "border": "rgba(198, 191, 137, 0.72)"
        },
        {
          "rgb": "240, 229, 228",
          "fg": "#491e1c",
          "border": "rgba(194, 144, 142, 0.72)"
        },
        {
          "rgb": "236, 241, 227",
          "fg": "#394b1a",
          "border": "rgba(176, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 233",
          "fg": "#491c30",
          "border": "rgba(194, 142, 164, 0.72)"
        },
        {
          "rgb": "227, 241, 227",
          "fg": "#1b4b1a",
          "border": "rgba(139, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 240",
          "fg": "#491c48",
          "border": "rgba(194, 142, 192, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#989898",
        "--cat-edge-mid": "#7c7b7d",
        "--cat-edge-bottom": "#605e63",
        "--bg-page": "#7c7b7d",
        "--bg-surface": "rgba(27, 31, 38, 0.74)",
        "--bg-surface-strong": "rgba(25, 29, 35, 0.86)",
        "--bg-subtle": "rgba(59, 50, 42, 0.80)",
        "--bg-elevated": "rgba(29, 34, 41, 0.96)",
        "--text-primary": "#edeff1",
        "--text-secondary": "#bbc0c7",
        "--text-muted": "#9ba1aa",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(143, 120, 100, 0.36)",
        "--border-grid": "rgba(197, 202, 210, 0.16)",
        "--accent": "#ccab8e",
        "--accent-soft": "rgba(94, 69, 48, 0.78)",
        "--today-highlight": "rgba(189, 156, 127, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#b1b6bd",
        "--course-inactive-border": "rgba(135, 144, 160, 0.35)",
        "--theme-meta": "#191d23"
      },
      "courses": [
        {
          "rgb": "72, 54, 39",
          "fg": "#f0eae4",
          "border": "rgba(176, 140, 109, 0.50)"
        },
        {
          "rgb": "75, 71, 36",
          "fg": "#f1f0e3",
          "border": "rgba(182, 173, 103, 0.50)"
        },
        {
          "rgb": "72, 40, 39",
          "fg": "#f0e5e4",
          "border": "rgba(176, 112, 109, 0.50)"
        },
        {
          "rgb": "61, 75, 36",
          "fg": "#ecf1e3",
          "border": "rgba(153, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 53",
          "fg": "#f0e4e9",
          "border": "rgba(176, 109, 138, 0.50)"
        },
        {
          "rgb": "37, 75, 36",
          "fg": "#e3f1e3",
          "border": "rgba(106, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 72",
          "fg": "#f0e4f0",
          "border": "rgba(176, 109, 174, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-08",
    "name": "小猫 #7",
    "image": "./assets/cats/cat-08.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#809bc0",
        "--cat-edge-mid": "#889cb9",
        "--cat-edge-bottom": "#909db3",
        "--bg-page": "#889cb9",
        "--bg-surface": "rgba(244, 246, 249, 0.72)",
        "--bg-surface-strong": "rgba(248, 249, 251, 0.84)",
        "--bg-subtle": "rgba(227, 233, 241, 0.78)",
        "--bg-elevated": "rgba(248, 249, 251, 0.95)",
        "--text-primary": "#191f28",
        "--text-secondary": "#3e495a",
        "--text-muted": "#5c677a",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(165, 179, 201, 0.52)",
        "--border-grid": "rgba(126, 150, 189, 0.26)",
        "--accent": "#46699e",
        "--accent-soft": "rgba(212, 221, 236, 0.85)",
        "--today-highlight": "rgba(99, 133, 185, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#545e6d",
        "--course-inactive-border": "rgba(174, 181, 192, 0.50)",
        "--theme-meta": "#809bc0"
      },
      "courses": [
        {
          "rgb": "227, 233, 241",
          "fg": "#192d4c",
          "border": "rgba(136, 161, 199, 0.72)"
        },
        {
          "rgb": "226, 226, 243",
          "fg": "#18164f",
          "border": "rgba(134, 132, 204, 0.72)"
        },
        {
          "rgb": "227, 239, 241",
          "fg": "#19434c",
          "border": "rgba(136, 188, 199, 0.72)"
        },
        {
          "rgb": "234, 226, 243",
          "fg": "#33164f",
          "border": "rgba(168, 132, 204, 0.72)"
        },
        {
          "rgb": "227, 241, 237",
          "fg": "#194c3d",
          "border": "rgba(136, 199, 181, 0.72)"
        },
        {
          "rgb": "243, 226, 241",
          "fg": "#4f1649",
          "border": "rgba(204, 132, 196, 0.72)"
        },
        {
          "rgb": "227, 241, 229",
          "fg": "#194c21",
          "border": "rgba(136, 199, 147, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#637895",
        "--cat-edge-mid": "#6a7990",
        "--cat-edge-bottom": "#707a8b",
        "--bg-page": "#6a7990",
        "--bg-surface": "rgba(25, 31, 41, 0.74)",
        "--bg-surface-strong": "rgba(23, 28, 37, 0.86)",
        "--bg-subtle": "rgba(37, 48, 64, 0.80)",
        "--bg-elevated": "rgba(27, 33, 43, 0.96)",
        "--text-primary": "#edeff1",
        "--text-secondary": "#bbc0c7",
        "--text-muted": "#9ba1aa",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(96, 117, 148, 0.36)",
        "--border-grid": "rgba(197, 202, 210, 0.16)",
        "--accent": "#89a5d1",
        "--accent-soft": "rgba(44, 65, 98, 0.78)",
        "--today-highlight": "rgba(121, 150, 195, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#b1b6bd",
        "--course-inactive-border": "rgba(135, 144, 160, 0.35)",
        "--theme-meta": "#171c25"
      },
      "courses": [
        {
          "rgb": "35, 51, 76",
          "fg": "#e3e9f1",
          "border": "rgba(102, 134, 183, 0.50)"
        },
        {
          "rgb": "34, 32, 79",
          "fg": "#e2e2f3",
          "border": "rgba(98, 96, 189, 0.50)"
        },
        {
          "rgb": "35, 68, 76",
          "fg": "#e3eff1",
          "border": "rgba(102, 168, 183, 0.50)"
        },
        {
          "rgb": "56, 32, 79",
          "fg": "#eae2f3",
          "border": "rgba(143, 96, 189, 0.50)"
        },
        {
          "rgb": "35, 76, 64",
          "fg": "#e3f1ed",
          "border": "rgba(102, 183, 159, 0.50)"
        },
        {
          "rgb": "79, 32, 74",
          "fg": "#f3e2f1",
          "border": "rgba(189, 96, 179, 0.50)"
        },
        {
          "rgb": "35, 76, 42",
          "fg": "#e3f1e5",
          "border": "rgba(102, 183, 115, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-09",
    "name": "小猫 #8",
    "image": "./assets/cats/cat-09.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#5d575b",
        "--cat-edge-mid": "#5c4b4b",
        "--cat-edge-bottom": "#5c403b",
        "--bg-page": "#5c4b4b",
        "--bg-surface": "rgba(249, 246, 244, 0.72)",
        "--bg-surface-strong": "rgba(251, 249, 248, 0.84)",
        "--bg-subtle": "rgba(241, 232, 227, 0.78)",
        "--bg-elevated": "rgba(251, 249, 248, 0.95)",
        "--text-primary": "#281f19",
        "--text-secondary": "#5a483e",
        "--text-muted": "#7a675c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(208, 177, 158, 0.52)",
        "--border-grid": "rgba(191, 149, 125, 0.26)",
        "--accent": "#b06234",
        "--accent-soft": "rgba(240, 220, 207, 0.85)",
        "--today-highlight": "rgba(203, 127, 82, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#6e5d53",
        "--course-inactive-border": "rgba(193, 181, 173, 0.50)",
        "--theme-meta": "#5d575b"
      },
      "courses": [
        {
          "rgb": "244, 232, 224",
          "fg": "#502b15",
          "border": "rgba(209, 157, 126, 0.72)"
        },
        {
          "rgb": "244, 240, 224",
          "fg": "#504415",
          "border": "rgba(209, 192, 126, 0.72)"
        },
        {
          "rgb": "244, 224, 225",
          "fg": "#501518",
          "border": "rgba(209, 126, 130, 0.72)"
        },
        {
          "rgb": "239, 244, 224",
          "fg": "#405015",
          "border": "rgba(187, 209, 126, 0.72)"
        },
        {
          "rgb": "244, 224, 235",
          "fg": "#501534",
          "border": "rgba(209, 126, 170, 0.72)"
        },
        {
          "rgb": "227, 244, 224",
          "fg": "#1c5015",
          "border": "rgba(137, 209, 126, 0.72)"
        },
        {
          "rgb": "243, 224, 244",
          "fg": "#4c1550",
          "border": "rgba(204, 126, 209, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#484346",
        "--cat-edge-mid": "#473a3a",
        "--cat-edge-bottom": "#47312e",
        "--bg-page": "#473a3a",
        "--bg-surface": "rgba(41, 31, 25, 0.74)",
        "--bg-surface-strong": "rgba(37, 28, 23, 0.86)",
        "--bg-subtle": "rgba(64, 47, 37, 0.80)",
        "--bg-elevated": "rgba(43, 33, 27, 0.96)",
        "--text-primary": "#f1efed",
        "--text-secondary": "#c7c0bb",
        "--text-muted": "#aaa19b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(158, 113, 86, 0.36)",
        "--border-grid": "rgba(210, 202, 197, 0.16)",
        "--accent": "#dca17e",
        "--accent-soft": "rgba(109, 61, 32, 0.78)",
        "--today-highlight": "rgba(210, 144, 105, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb6b1",
        "--course-inactive-border": "rgba(160, 144, 135, 0.35)",
        "--theme-meta": "#251c17"
      },
      "courses": [
        {
          "rgb": "79, 50, 32",
          "fg": "#f3e8e1",
          "border": "rgba(196, 129, 88, 0.50)"
        },
        {
          "rgb": "79, 69, 32",
          "fg": "#f3efe1",
          "border": "rgba(196, 174, 88, 0.50)"
        },
        {
          "rgb": "79, 32, 34",
          "fg": "#f3e1e2",
          "border": "rgba(196, 88, 94, 0.50)"
        },
        {
          "rgb": "66, 79, 32",
          "fg": "#eef3e1",
          "border": "rgba(167, 196, 88, 0.50)"
        },
        {
          "rgb": "79, 32, 57",
          "fg": "#f3e1eb",
          "border": "rgba(196, 88, 145, 0.50)"
        },
        {
          "rgb": "38, 79, 32",
          "fg": "#e3f3e1",
          "border": "rgba(102, 196, 88, 0.50)"
        },
        {
          "rgb": "76, 32, 79",
          "fg": "#f2e1f3",
          "border": "rgba(189, 88, 196, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-10",
    "name": "小猫 #9",
    "image": "./assets/cats/cat-10.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#7b7065",
        "--cat-edge-mid": "#867d6f",
        "--cat-edge-bottom": "#918a7a",
        "--bg-page": "#867d6f",
        "--bg-surface": "rgba(248, 247, 246, 0.72)",
        "--bg-surface-strong": "rgba(250, 250, 249, 0.84)",
        "--bg-subtle": "rgba(237, 235, 231, 0.78)",
        "--bg-elevated": "rgba(250, 250, 249, 0.95)",
        "--text-primary": "#26221b",
        "--text-secondary": "#584f40",
        "--text-muted": "#7a6f5c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(198, 189, 168, 0.52)",
        "--border-grid": "rgba(173, 162, 142, 0.26)",
        "--accent": "#836f43",
        "--accent-soft": "rgba(234, 228, 214, 0.85)",
        "--today-highlight": "rgba(178, 156, 106, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#67625a",
        "--course-inactive-border": "rgba(188, 184, 179, 0.50)",
        "--theme-meta": "#7b7065"
      },
      "courses": [
        {
          "rgb": "240, 236, 228",
          "fg": "#493b1c",
          "border": "rgba(194, 178, 142, 0.72)"
        },
        {
          "rgb": "240, 241, 227",
          "fg": "#464b1a",
          "border": "rgba(191, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 231, 228",
          "fg": "#49281c",
          "border": "rgba(194, 156, 142, 0.72)"
        },
        {
          "rgb": "233, 241, 227",
          "fg": "#2e4b1a",
          "border": "rgba(162, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 231",
          "fg": "#491c25",
          "border": "rgba(194, 142, 153, 0.72)"
        },
        {
          "rgb": "227, 241, 230",
          "fg": "#1a4b23",
          "border": "rgba(137, 198, 149, 0.72)"
        },
        {
          "rgb": "240, 228, 237",
          "fg": "#491c3e",
          "border": "rgba(194, 142, 181, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#5f574e",
        "--cat-edge-mid": "#686156",
        "--cat-edge-bottom": "#716b5f",
        "--bg-page": "#686156",
        "--bg-surface": "rgba(38, 34, 27, 0.74)",
        "--bg-surface-strong": "rgba(35, 31, 25, 0.86)",
        "--bg-subtle": "rgba(59, 54, 42, 0.80)",
        "--bg-elevated": "rgba(41, 37, 29, 0.96)",
        "--text-primary": "#f1f0ed",
        "--text-secondary": "#c7c3bb",
        "--text-muted": "#aaa59b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(143, 130, 100, 0.36)",
        "--border-grid": "rgba(210, 205, 197, 0.16)",
        "--accent": "#c6b080",
        "--accent-soft": "rgba(94, 80, 48, 0.78)",
        "--today-highlight": "rgba(189, 170, 127, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb9b1",
        "--course-inactive-border": "rgba(160, 151, 135, 0.35)",
        "--theme-meta": "#231f19"
      },
      "courses": [
        {
          "rgb": "72, 62, 39",
          "fg": "#f0ece4",
          "border": "rgba(176, 155, 109, 0.50)"
        },
        {
          "rgb": "71, 75, 36",
          "fg": "#f0f1e3",
          "border": "rgba(173, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 48, 39",
          "fg": "#f0e7e4",
          "border": "rgba(176, 127, 109, 0.50)"
        },
        {
          "rgb": "52, 75, 36",
          "fg": "#e9f1e3",
          "border": "rgba(135, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 46",
          "fg": "#f0e4e7",
          "border": "rgba(176, 109, 123, 0.50)"
        },
        {
          "rgb": "36, 75, 44",
          "fg": "#e3f1e6",
          "border": "rgba(103, 182, 118, 0.50)"
        },
        {
          "rgb": "72, 39, 64",
          "fg": "#f0e4ed",
          "border": "rgba(176, 109, 159, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-11",
    "name": "小猫 #10",
    "image": "./assets/cats/cat-11.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#585f55",
        "--cat-edge-mid": "#706f65",
        "--cat-edge-bottom": "#888075",
        "--bg-page": "#706f65",
        "--bg-surface": "rgba(248, 247, 246, 0.72)",
        "--bg-surface-strong": "rgba(250, 249, 249, 0.84)",
        "--bg-subtle": "rgba(237, 234, 231, 0.78)",
        "--bg-elevated": "rgba(250, 249, 249, 0.95)",
        "--text-primary": "#26211b",
        "--text-secondary": "#584d40",
        "--text-muted": "#7a6c5c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(198, 183, 168, 0.52)",
        "--border-grid": "rgba(173, 159, 142, 0.26)",
        "--accent": "#97724e",
        "--accent-soft": "rgba(234, 224, 214, 0.85)",
        "--today-highlight": "rgba(178, 142, 106, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#67615a",
        "--course-inactive-border": "rgba(188, 183, 179, 0.50)",
        "--theme-meta": "#585f55"
      },
      "courses": [
        {
          "rgb": "240, 234, 228",
          "fg": "#49331c",
          "border": "rgba(194, 168, 142, 0.72)"
        },
        {
          "rgb": "241, 240, 227",
          "fg": "#4b471a",
          "border": "rgba(198, 193, 137, 0.72)"
        },
        {
          "rgb": "240, 229, 228",
          "fg": "#49201c",
          "border": "rgba(194, 146, 142, 0.72)"
        },
        {
          "rgb": "236, 241, 227",
          "fg": "#374b1a",
          "border": "rgba(174, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 233",
          "fg": "#491c2e",
          "border": "rgba(194, 142, 163, 0.72)"
        },
        {
          "rgb": "227, 241, 227",
          "fg": "#1a4b1a",
          "border": "rgba(137, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 239",
          "fg": "#491c46",
          "border": "rgba(194, 142, 191, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#444a42",
        "--cat-edge-mid": "#57564e",
        "--cat-edge-bottom": "#6a635b",
        "--bg-page": "#57564e",
        "--bg-surface": "rgba(38, 33, 27, 0.74)",
        "--bg-surface-strong": "rgba(35, 31, 25, 0.86)",
        "--bg-subtle": "rgba(59, 51, 42, 0.80)",
        "--bg-elevated": "rgba(41, 36, 29, 0.96)",
        "--text-primary": "#f1efed",
        "--text-secondary": "#c7c2bb",
        "--text-muted": "#aaa39b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(143, 122, 100, 0.36)",
        "--border-grid": "rgba(210, 204, 197, 0.16)",
        "--accent": "#ccad8e",
        "--accent-soft": "rgba(94, 71, 48, 0.78)",
        "--today-highlight": "rgba(189, 158, 127, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb8b1",
        "--course-inactive-border": "rgba(160, 148, 135, 0.35)",
        "--theme-meta": "#231f19"
      },
      "courses": [
        {
          "rgb": "72, 56, 39",
          "fg": "#f0eae4",
          "border": "rgba(176, 142, 109, 0.50)"
        },
        {
          "rgb": "75, 72, 36",
          "fg": "#f1f0e3",
          "border": "rgba(182, 175, 103, 0.50)"
        },
        {
          "rgb": "72, 41, 39",
          "fg": "#f0e5e4",
          "border": "rgba(176, 114, 109, 0.50)"
        },
        {
          "rgb": "60, 75, 36",
          "fg": "#ecf1e3",
          "border": "rgba(150, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 52",
          "fg": "#f0e4e9",
          "border": "rgba(176, 109, 136, 0.50)"
        },
        {
          "rgb": "36, 75, 36",
          "fg": "#e3f1e3",
          "border": "rgba(103, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 70",
          "fg": "#f0e4ef",
          "border": "rgba(176, 109, 172, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-12",
    "name": "小猫 #11",
    "image": "./assets/cats/cat-12.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#735338",
        "--cat-edge-mid": "#503c2a",
        "--cat-edge-bottom": "#2d261d",
        "--bg-page": "#503c2a",
        "--bg-surface": "rgba(249, 247, 244, 0.72)",
        "--bg-surface-strong": "rgba(251, 250, 248, 0.84)",
        "--bg-subtle": "rgba(241, 235, 227, 0.78)",
        "--bg-elevated": "rgba(251, 250, 248, 0.95)",
        "--text-primary": "#282119",
        "--text-secondary": "#5a4d3e",
        "--text-muted": "#7a6b5c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(208, 185, 158, 0.52)",
        "--border-grid": "rgba(191, 160, 125, 0.26)",
        "--accent": "#b07634",
        "--accent-soft": "rgba(240, 225, 207, 0.85)",
        "--today-highlight": "rgba(203, 146, 82, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#6e6153",
        "--course-inactive-border": "rgba(193, 184, 173, 0.50)",
        "--theme-meta": "#735338"
      },
      "courses": [
        {
          "rgb": "244, 235, 224",
          "fg": "#503415",
          "border": "rgba(209, 170, 126, 0.72)"
        },
        {
          "rgb": "244, 243, 224",
          "fg": "#504d15",
          "border": "rgba(209, 205, 126, 0.72)"
        },
        {
          "rgb": "244, 226, 224",
          "fg": "#501b15",
          "border": "rgba(209, 135, 126, 0.72)"
        },
        {
          "rgb": "235, 244, 224",
          "fg": "#375015",
          "border": "rgba(174, 209, 126, 0.72)"
        },
        {
          "rgb": "244, 224, 232",
          "fg": "#50152b",
          "border": "rgba(209, 126, 157, 0.72)"
        },
        {
          "rgb": "224, 244, 225",
          "fg": "#155017",
          "border": "rgba(126, 209, 129, 0.72)"
        },
        {
          "rgb": "244, 224, 242",
          "fg": "#50154b",
          "border": "rgba(209, 126, 202, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#59402b",
        "--cat-edge-mid": "#3e2e20",
        "--cat-edge-bottom": "#231d16",
        "--bg-page": "#3e2e20",
        "--bg-surface": "rgba(41, 33, 25, 0.74)",
        "--bg-surface-strong": "rgba(37, 31, 23, 0.86)",
        "--bg-subtle": "rgba(64, 51, 37, 0.80)",
        "--bg-elevated": "rgba(43, 36, 27, 0.96)",
        "--text-primary": "#f1efed",
        "--text-secondary": "#c7c2bb",
        "--text-muted": "#aaa39b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(158, 124, 86, 0.36)",
        "--border-grid": "rgba(210, 204, 197, 0.16)",
        "--accent": "#dcb07e",
        "--accent-soft": "rgba(109, 73, 32, 0.78)",
        "--today-highlight": "rgba(210, 161, 105, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb7b1",
        "--course-inactive-border": "rgba(160, 148, 135, 0.35)",
        "--theme-meta": "#251f17"
      },
      "courses": [
        {
          "rgb": "79, 57, 32",
          "fg": "#f3ebe1",
          "border": "rgba(196, 146, 88, 0.50)"
        },
        {
          "rgb": "79, 77, 32",
          "fg": "#f3f2e1",
          "border": "rgba(196, 191, 88, 0.50)"
        },
        {
          "rgb": "79, 37, 32",
          "fg": "#f3e3e1",
          "border": "rgba(196, 100, 88, 0.50)"
        },
        {
          "rgb": "59, 79, 32",
          "fg": "#ebf3e1",
          "border": "rgba(150, 196, 88, 0.50)"
        },
        {
          "rgb": "79, 32, 49",
          "fg": "#f3e1e8",
          "border": "rgba(196, 88, 128, 0.50)"
        },
        {
          "rgb": "32, 79, 33",
          "fg": "#e1f3e1",
          "border": "rgba(88, 196, 92, 0.50)"
        },
        {
          "rgb": "79, 32, 75",
          "fg": "#f3e1f2",
          "border": "rgba(196, 88, 186, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-13",
    "name": "小猫 #12",
    "image": "./assets/cats/cat-13.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#a2b0c2",
        "--cat-edge-mid": "#878f99",
        "--cat-edge-bottom": "#6d6e71",
        "--bg-page": "#878f99",
        "--bg-surface": "rgba(246, 247, 248, 0.72)",
        "--bg-surface-strong": "rgba(249, 249, 250, 0.84)",
        "--bg-subtle": "rgba(231, 233, 237, 0.78)",
        "--bg-elevated": "rgba(249, 249, 250, 0.95)",
        "--text-primary": "#1b1f26",
        "--text-secondary": "#404958",
        "--text-muted": "#5c677a",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(168, 179, 198, 0.52)",
        "--border-grid": "rgba(142, 154, 173, 0.26)",
        "--accent": "#4e6997",
        "--accent-soft": "rgba(214, 221, 234, 0.85)",
        "--today-highlight": "rgba(106, 133, 178, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#5a5f67",
        "--course-inactive-border": "rgba(179, 182, 188, 0.50)",
        "--theme-meta": "#a2b0c2"
      },
      "courses": [
        {
          "rgb": "228, 233, 240",
          "fg": "#1c2d49",
          "border": "rgba(142, 161, 194, 0.72)"
        },
        {
          "rgb": "228, 227, 241",
          "fg": "#1c1a4b",
          "border": "rgba(140, 137, 198, 0.72)"
        },
        {
          "rgb": "228, 238, 240",
          "fg": "#1c4049",
          "border": "rgba(142, 183, 194, 0.72)"
        },
        {
          "rgb": "234, 227, 241",
          "fg": "#341a4b",
          "border": "rgba(169, 137, 198, 0.72)"
        },
        {
          "rgb": "228, 240, 237",
          "fg": "#1c493d",
          "border": "rgba(142, 194, 180, 0.72)"
        },
        {
          "rgb": "241, 227, 239",
          "fg": "#4b1a45",
          "border": "rgba(198, 137, 191, 0.72)"
        },
        {
          "rgb": "228, 240, 230",
          "fg": "#1c4924",
          "border": "rgba(142, 194, 151, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#7e8997",
        "--cat-edge-mid": "#696f77",
        "--cat-edge-bottom": "#555558",
        "--bg-page": "#696f77",
        "--bg-surface": "rgba(27, 31, 38, 0.74)",
        "--bg-surface-strong": "rgba(25, 29, 35, 0.86)",
        "--bg-subtle": "rgba(42, 48, 59, 0.80)",
        "--bg-elevated": "rgba(29, 34, 41, 0.96)",
        "--text-primary": "#edeff1",
        "--text-secondary": "#bbc0c7",
        "--text-muted": "#9ba1aa",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(100, 117, 143, 0.36)",
        "--border-grid": "rgba(197, 202, 210, 0.16)",
        "--accent": "#8ea5cc",
        "--accent-soft": "rgba(48, 65, 94, 0.78)",
        "--today-highlight": "rgba(127, 150, 189, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#b1b6bd",
        "--course-inactive-border": "rgba(135, 144, 160, 0.35)",
        "--theme-meta": "#191d23"
      },
      "courses": [
        {
          "rgb": "39, 51, 72",
          "fg": "#e4e9f0",
          "border": "rgba(109, 134, 176, 0.50)"
        },
        {
          "rgb": "38, 36, 75",
          "fg": "#e4e3f1",
          "border": "rgba(107, 103, 182, 0.50)"
        },
        {
          "rgb": "39, 66, 72",
          "fg": "#e4eef0",
          "border": "rgba(109, 162, 176, 0.50)"
        },
        {
          "rgb": "57, 36, 75",
          "fg": "#eae3f1",
          "border": "rgba(144, 103, 182, 0.50)"
        },
        {
          "rgb": "39, 72, 63",
          "fg": "#e4f0ed",
          "border": "rgba(109, 176, 157, 0.50)"
        },
        {
          "rgb": "75, 36, 70",
          "fg": "#f1e3ef",
          "border": "rgba(182, 103, 172, 0.50)"
        },
        {
          "rgb": "39, 72, 45",
          "fg": "#e4f0e6",
          "border": "rgba(109, 176, 121, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-14",
    "name": "小猫 #13",
    "image": "./assets/cats/cat-14.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#8f7d72",
        "--cat-edge-mid": "#887c79",
        "--cat-edge-bottom": "#817c80",
        "--bg-page": "#887c79",
        "--bg-surface": "rgba(248, 246, 246, 0.72)",
        "--bg-surface-strong": "rgba(250, 249, 249, 0.84)",
        "--bg-subtle": "rgba(237, 233, 231, 0.78)",
        "--bg-elevated": "rgba(250, 249, 249, 0.95)",
        "--text-primary": "#261f1b",
        "--text-secondary": "#584840",
        "--text-muted": "#7a665c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(198, 179, 168, 0.52)",
        "--border-grid": "rgba(173, 153, 142, 0.26)",
        "--accent": "#97674e",
        "--accent-soft": "rgba(234, 221, 214, 0.85)",
        "--today-highlight": "rgba(178, 132, 106, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#675f5a",
        "--course-inactive-border": "rgba(188, 182, 179, 0.50)",
        "--theme-meta": "#8f7d72"
      },
      "courses": [
        {
          "rgb": "240, 232, 228",
          "fg": "#492c1c",
          "border": "rgba(194, 160, 142, 0.72)"
        },
        {
          "rgb": "241, 238, 227",
          "fg": "#4b401a",
          "border": "rgba(198, 184, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 229",
          "fg": "#491c1f",
          "border": "rgba(194, 142, 145, 0.72)"
        },
        {
          "rgb": "238, 241, 227",
          "fg": "#3f4b1a",
          "border": "rgba(183, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 235",
          "fg": "#491c35",
          "border": "rgba(194, 142, 170, 0.72)"
        },
        {
          "rgb": "229, 241, 227",
          "fg": "#214b1a",
          "border": "rgba(146, 198, 137, 0.72)"
        },
        {
          "rgb": "239, 228, 240",
          "fg": "#451c49",
          "border": "rgba(189, 142, 194, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#6f6158",
        "--cat-edge-mid": "#6a605e",
        "--cat-edge-bottom": "#646063",
        "--bg-page": "#6a605e",
        "--bg-surface": "rgba(38, 31, 27, 0.74)",
        "--bg-surface-strong": "rgba(35, 29, 25, 0.86)",
        "--bg-subtle": "rgba(59, 48, 42, 0.80)",
        "--bg-elevated": "rgba(41, 34, 29, 0.96)",
        "--text-primary": "#f1efed",
        "--text-secondary": "#c7c0bb",
        "--text-muted": "#aaa19b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(143, 116, 100, 0.36)",
        "--border-grid": "rgba(210, 202, 197, 0.16)",
        "--accent": "#cca48e",
        "--accent-soft": "rgba(94, 64, 48, 0.78)",
        "--today-highlight": "rgba(189, 148, 127, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb5b1",
        "--course-inactive-border": "rgba(160, 144, 135, 0.35)",
        "--theme-meta": "#231d19"
      },
      "courses": [
        {
          "rgb": "72, 51, 39",
          "fg": "#f0e8e4",
          "border": "rgba(176, 132, 109, 0.50)"
        },
        {
          "rgb": "75, 66, 36",
          "fg": "#f1eee3",
          "border": "rgba(182, 164, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 41",
          "fg": "#f0e4e5",
          "border": "rgba(176, 109, 113, 0.50)"
        },
        {
          "rgb": "65, 75, 36",
          "fg": "#eef1e3",
          "border": "rgba(162, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 57",
          "fg": "#f0e4eb",
          "border": "rgba(176, 109, 145, 0.50)"
        },
        {
          "rgb": "42, 75, 36",
          "fg": "#e5f1e3",
          "border": "rgba(115, 182, 103, 0.50)"
        },
        {
          "rgb": "69, 39, 72",
          "fg": "#efe4f0",
          "border": "rgba(170, 109, 176, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-15",
    "name": "小猫 #14",
    "image": "./assets/cats/cat-15.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#857e78",
        "--cat-edge-mid": "#76706b",
        "--cat-edge-bottom": "#67625f",
        "--bg-page": "#76706b",
        "--bg-surface": "rgba(248, 247, 246, 0.72)",
        "--bg-surface-strong": "rgba(250, 249, 249, 0.84)",
        "--bg-subtle": "rgba(237, 234, 231, 0.78)",
        "--bg-elevated": "rgba(250, 249, 249, 0.95)",
        "--text-primary": "#26211b",
        "--text-secondary": "#584c40",
        "--text-muted": "#7a6b5c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(198, 183, 168, 0.52)",
        "--border-grid": "rgba(173, 158, 142, 0.26)",
        "--accent": "#97724e",
        "--accent-soft": "rgba(234, 224, 214, 0.85)",
        "--today-highlight": "rgba(178, 142, 106, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#67605a",
        "--course-inactive-border": "rgba(188, 183, 179, 0.50)",
        "--theme-meta": "#857e78"
      },
      "courses": [
        {
          "rgb": "240, 234, 228",
          "fg": "#49331c",
          "border": "rgba(194, 168, 142, 0.72)"
        },
        {
          "rgb": "241, 240, 227",
          "fg": "#4b471a",
          "border": "rgba(198, 193, 137, 0.72)"
        },
        {
          "rgb": "240, 229, 228",
          "fg": "#49201c",
          "border": "rgba(194, 146, 142, 0.72)"
        },
        {
          "rgb": "236, 241, 227",
          "fg": "#374b1a",
          "border": "rgba(174, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 233",
          "fg": "#491c2e",
          "border": "rgba(194, 142, 163, 0.72)"
        },
        {
          "rgb": "227, 241, 227",
          "fg": "#1a4b1a",
          "border": "rgba(137, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 239",
          "fg": "#491c46",
          "border": "rgba(194, 142, 191, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#67625d",
        "--cat-edge-mid": "#5c5753",
        "--cat-edge-bottom": "#504c4a",
        "--bg-page": "#5c5753",
        "--bg-surface": "rgba(38, 33, 27, 0.74)",
        "--bg-surface-strong": "rgba(35, 30, 25, 0.86)",
        "--bg-subtle": "rgba(59, 51, 42, 0.80)",
        "--bg-elevated": "rgba(41, 35, 29, 0.96)",
        "--text-primary": "#f1efed",
        "--text-secondary": "#c7c1bb",
        "--text-muted": "#aaa39b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(143, 122, 100, 0.36)",
        "--border-grid": "rgba(210, 204, 197, 0.16)",
        "--accent": "#ccad8e",
        "--accent-soft": "rgba(94, 71, 48, 0.78)",
        "--today-highlight": "rgba(189, 158, 127, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb7b1",
        "--course-inactive-border": "rgba(160, 147, 135, 0.35)",
        "--theme-meta": "#231e19"
      },
      "courses": [
        {
          "rgb": "72, 56, 39",
          "fg": "#f0eae4",
          "border": "rgba(176, 142, 109, 0.50)"
        },
        {
          "rgb": "75, 72, 36",
          "fg": "#f1f0e3",
          "border": "rgba(182, 175, 103, 0.50)"
        },
        {
          "rgb": "72, 41, 39",
          "fg": "#f0e5e4",
          "border": "rgba(176, 114, 109, 0.50)"
        },
        {
          "rgb": "60, 75, 36",
          "fg": "#ecf1e3",
          "border": "rgba(150, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 52",
          "fg": "#f0e4e9",
          "border": "rgba(176, 109, 136, 0.50)"
        },
        {
          "rgb": "36, 75, 36",
          "fg": "#e3f1e3",
          "border": "rgba(103, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 70",
          "fg": "#f0e4ef",
          "border": "rgba(176, 109, 172, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-16",
    "name": "小猫 #15",
    "image": "./assets/cats/cat-16.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#82695e",
        "--cat-edge-mid": "#916f65",
        "--cat-edge-bottom": "#a1756d",
        "--bg-page": "#916f65",
        "--bg-surface": "rgba(249, 245, 244, 0.72)",
        "--bg-surface-strong": "rgba(251, 248, 248, 0.84)",
        "--bg-subtle": "rgba(241, 230, 227, 0.78)",
        "--bg-elevated": "rgba(251, 248, 248, 0.95)",
        "--text-primary": "#281d19",
        "--text-secondary": "#5a443e",
        "--text-muted": "#7a625c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(205, 171, 161, 0.52)",
        "--border-grid": "rgba(191, 139, 125, 0.26)",
        "--accent": "#a9533c",
        "--accent-soft": "rgba(238, 216, 209, 0.85)",
        "--today-highlight": "rgba(196, 112, 89, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#6e5953",
        "--course-inactive-border": "rgba(193, 178, 173, 0.50)",
        "--theme-meta": "#82695e"
      },
      "courses": [
        {
          "rgb": "243, 229, 225",
          "fg": "#502215",
          "border": "rgba(207, 145, 128, 0.72)"
        },
        {
          "rgb": "244, 237, 224",
          "fg": "#503b15",
          "border": "rgba(209, 179, 126, 0.72)"
        },
        {
          "rgb": "243, 225, 229",
          "fg": "#501521",
          "border": "rgba(207, 128, 144, 0.72)"
        },
        {
          "rgb": "242, 244, 224",
          "fg": "#495015",
          "border": "rgba(200, 209, 126, 0.72)"
        },
        {
          "rgb": "243, 225, 238",
          "fg": "#50153d",
          "border": "rgba(207, 128, 182, 0.72)"
        },
        {
          "rgb": "230, 244, 224",
          "fg": "#265015",
          "border": "rgba(150, 209, 126, 0.72)"
        },
        {
          "rgb": "239, 225, 243",
          "fg": "#431550",
          "border": "rgba(190, 128, 207, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#655149",
        "--cat-edge-mid": "#71564e",
        "--cat-edge-bottom": "#7d5b55",
        "--bg-page": "#71564e",
        "--bg-surface": "rgba(41, 28, 25, 0.74)",
        "--bg-surface-strong": "rgba(37, 26, 23, 0.86)",
        "--bg-subtle": "rgba(64, 43, 37, 0.80)",
        "--bg-elevated": "rgba(43, 31, 27, 0.96)",
        "--text-primary": "#f1eeed",
        "--text-secondary": "#c7bebb",
        "--text-muted": "#aa9f9b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(154, 104, 90, 0.36)",
        "--border-grid": "rgba(210, 200, 197, 0.16)",
        "--accent": "#d99481",
        "--accent-soft": "rgba(105, 52, 37, 0.78)",
        "--today-highlight": "rgba(204, 132, 112, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb4b1",
        "--course-inactive-border": "rgba(160, 140, 135, 0.35)",
        "--theme-meta": "#251a17"
      },
      "courses": [
        {
          "rgb": "79, 42, 32",
          "fg": "#f3e5e1",
          "border": "rgba(193, 113, 91, 0.50)"
        },
        {
          "rgb": "79, 62, 32",
          "fg": "#f3ede1",
          "border": "rgba(196, 157, 88, 0.50)"
        },
        {
          "rgb": "79, 32, 42",
          "fg": "#f3e1e5",
          "border": "rgba(193, 91, 112, 0.50)"
        },
        {
          "rgb": "74, 79, 32",
          "fg": "#f1f3e1",
          "border": "rgba(184, 196, 88, 0.50)"
        },
        {
          "rgb": "79, 32, 64",
          "fg": "#f3e1ed",
          "border": "rgba(193, 91, 161, 0.50)"
        },
        {
          "rgb": "45, 79, 32",
          "fg": "#e6f3e1",
          "border": "rgba(119, 196, 88, 0.50)"
        },
        {
          "rgb": "69, 32, 79",
          "fg": "#efe1f3",
          "border": "rgba(171, 91, 193, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-17",
    "name": "小猫 #16",
    "image": "./assets/cats/cat-17.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#887f74",
        "--cat-edge-mid": "#77695e",
        "--cat-edge-bottom": "#675449",
        "--bg-page": "#77695e",
        "--bg-surface": "rgba(248, 247, 246, 0.72)",
        "--bg-surface-strong": "rgba(250, 249, 249, 0.84)",
        "--bg-subtle": "rgba(238, 235, 231, 0.78)",
        "--bg-elevated": "rgba(250, 249, 249, 0.95)",
        "--text-primary": "#26201b",
        "--text-secondary": "#594a3f",
        "--text-muted": "#7a685c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(198, 185, 168, 0.52)",
        "--border-grid": "rgba(174, 155, 141, 0.26)",
        "--accent": "#97774e",
        "--accent-soft": "rgba(234, 225, 214, 0.85)",
        "--today-highlight": "rgba(178, 147, 106, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#675f5a",
        "--course-inactive-border": "rgba(188, 182, 178, 0.50)",
        "--theme-meta": "#887f74"
      },
      "courses": [
        {
          "rgb": "240, 235, 228",
          "fg": "#49351c",
          "border": "rgba(194, 171, 142, 0.72)"
        },
        {
          "rgb": "241, 241, 227",
          "fg": "#4b4b1a",
          "border": "rgba(198, 197, 137, 0.72)"
        },
        {
          "rgb": "240, 230, 228",
          "fg": "#49231c",
          "border": "rgba(194, 149, 142, 0.72)"
        },
        {
          "rgb": "235, 241, 227",
          "fg": "#344b1a",
          "border": "rgba(170, 198, 137, 0.72)"
        },
        {
          "rgb": "240, 228, 232",
          "fg": "#491c2b",
          "border": "rgba(194, 142, 159, 0.72)"
        },
        {
          "rgb": "227, 241, 228",
          "fg": "#1a4b1d",
          "border": "rgba(137, 198, 141, 0.72)"
        },
        {
          "rgb": "240, 228, 239",
          "fg": "#491c43",
          "border": "rgba(194, 142, 187, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#6a635a",
        "--cat-edge-mid": "#5c5149",
        "--cat-edge-bottom": "#504138",
        "--bg-page": "#5c5149",
        "--bg-surface": "rgba(38, 32, 27, 0.74)",
        "--bg-surface-strong": "rgba(35, 29, 25, 0.86)",
        "--bg-subtle": "rgba(59, 52, 42, 0.80)",
        "--bg-elevated": "rgba(41, 34, 29, 0.96)",
        "--text-primary": "#f1efed",
        "--text-secondary": "#c7c0bb",
        "--text-muted": "#aaa29b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(143, 125, 100, 0.36)",
        "--border-grid": "rgba(210, 203, 197, 0.16)",
        "--accent": "#ccb18e",
        "--accent-soft": "rgba(94, 74, 48, 0.78)",
        "--today-highlight": "rgba(189, 162, 127, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb6b1",
        "--course-inactive-border": "rgba(160, 146, 135, 0.35)",
        "--theme-meta": "#231d19"
      },
      "courses": [
        {
          "rgb": "72, 58, 39",
          "fg": "#f0ebe4",
          "border": "rgba(176, 147, 109, 0.50)"
        },
        {
          "rgb": "75, 75, 36",
          "fg": "#f1f1e3",
          "border": "rgba(182, 180, 103, 0.50)"
        },
        {
          "rgb": "72, 44, 39",
          "fg": "#f0e6e4",
          "border": "rgba(176, 118, 109, 0.50)"
        },
        {
          "rgb": "57, 75, 36",
          "fg": "#ebf1e3",
          "border": "rgba(145, 182, 103, 0.50)"
        },
        {
          "rgb": "72, 39, 50",
          "fg": "#f0e4e8",
          "border": "rgba(176, 109, 131, 0.50)"
        },
        {
          "rgb": "36, 75, 39",
          "fg": "#e3f1e4",
          "border": "rgba(103, 182, 108, 0.50)"
        },
        {
          "rgb": "72, 39, 68",
          "fg": "#f0e4ef",
          "border": "rgba(176, 109, 168, 0.50)"
        }
      ]
    }
  },
  {
    "id": "cat-18",
    "name": "小猫 #17",
    "image": "./assets/cats/cat-18.jpg",
    "light": {
      "tokens": {
        "--cat-edge-top": "#978979",
        "--cat-edge-mid": "#826f5e",
        "--cat-edge-bottom": "#6e5643",
        "--bg-page": "#826f5e",
        "--bg-surface": "rgba(249, 247, 244, 0.72)",
        "--bg-surface-strong": "rgba(251, 249, 248, 0.84)",
        "--bg-subtle": "rgba(241, 233, 227, 0.78)",
        "--bg-elevated": "rgba(251, 249, 248, 0.95)",
        "--text-primary": "#282019",
        "--text-secondary": "#5a4b3e",
        "--text-muted": "#7a695c",
        "--text-on-accent": "#ffffff",
        "--border-light": "rgba(200, 181, 166, 0.52)",
        "--border-grid": "rgba(191, 155, 125, 0.26)",
        "--accent": "#9d6c48",
        "--accent-soft": "rgba(235, 222, 213, 0.85)",
        "--today-highlight": "rgba(184, 136, 101, 0.16)",
        "--course-inactive-rgb": "236, 234, 232",
        "--course-inactive-fg": "#6e5f53",
        "--course-inactive-border": "rgba(193, 182, 173, 0.50)",
        "--theme-meta": "#978979"
      },
      "courses": [
        {
          "rgb": "241, 233, 227",
          "fg": "#4b2f1a",
          "border": "rgba(198, 163, 138, 0.72)"
        },
        {
          "rgb": "242, 240, 226",
          "fg": "#4e4617",
          "border": "rgba(202, 192, 133, 0.72)"
        },
        {
          "rgb": "241, 227, 227",
          "fg": "#4b1a1a",
          "border": "rgba(198, 138, 138, 0.72)"
        },
        {
          "rgb": "237, 242, 226",
          "fg": "#3c4e17",
          "border": "rgba(180, 202, 133, 0.72)"
        },
        {
          "rgb": "241, 227, 234",
          "fg": "#4b1a31",
          "border": "rgba(198, 138, 166, 0.72)"
        },
        {
          "rgb": "227, 242, 226",
          "fg": "#1b4e17",
          "border": "rgba(138, 202, 133, 0.72)"
        },
        {
          "rgb": "241, 227, 241",
          "fg": "#4b1a4b",
          "border": "rgba(197, 138, 198, 0.72)"
        }
      ]
    },
    "dark": {
      "tokens": {
        "--cat-edge-top": "#756a5e",
        "--cat-edge-mid": "#655649",
        "--cat-edge-bottom": "#554334",
        "--bg-page": "#655649",
        "--bg-surface": "rgba(41, 32, 25, 0.74)",
        "--bg-surface-strong": "rgba(37, 30, 23, 0.86)",
        "--bg-subtle": "rgba(64, 49, 37, 0.80)",
        "--bg-elevated": "rgba(43, 35, 27, 0.96)",
        "--text-primary": "#f1efed",
        "--text-secondary": "#c7c1bb",
        "--text-muted": "#aaa29b",
        "--text-on-accent": "#111318",
        "--border-light": "rgba(147, 118, 97, 0.36)",
        "--border-grid": "rgba(210, 203, 197, 0.16)",
        "--accent": "#d0a88a",
        "--accent-soft": "rgba(97, 67, 45, 0.78)",
        "--today-highlight": "rgba(193, 152, 122, 0.20)",
        "--course-inactive-rgb": "38, 40, 46",
        "--course-inactive-fg": "#bdb7b1",
        "--course-inactive-border": "rgba(160, 146, 135, 0.35)",
        "--theme-meta": "#251e17"
      },
      "courses": [
        {
          "rgb": "75, 53, 36",
          "fg": "#f1e9e3",
          "border": "rgba(181, 137, 103, 0.50)"
        },
        {
          "rgb": "78, 71, 33",
          "fg": "#f2f0e2",
          "border": "rgba(187, 173, 98, 0.50)"
        },
        {
          "rgb": "75, 36, 36",
          "fg": "#f1e3e3",
          "border": "rgba(181, 104, 103, 0.50)"
        },
        {
          "rgb": "63, 78, 33",
          "fg": "#edf2e2",
          "border": "rgba(158, 187, 98, 0.50)"
        },
        {
          "rgb": "75, 36, 55",
          "fg": "#f1e3ea",
          "border": "rgba(181, 103, 140, 0.50)"
        },
        {
          "rgb": "36, 78, 33",
          "fg": "#e3f2e2",
          "border": "rgba(104, 187, 98, 0.50)"
        },
        {
          "rgb": "75, 36, 75",
          "fg": "#f1e3f1",
          "border": "rgba(180, 103, 181, 0.50)"
        }
      ]
    }
  }
];
