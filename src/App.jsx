import { createTheme, ThemeProvider, useTheme, alpha } from "@mui/material/styles";
import React, { useMemo, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Container,
  Box,
  Button,
  Stack,
  Chip,
  Grid,
  Card,
  CardContent,
  Avatar,
  Divider,
  Link as MuiLink,
  Paper,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  CssBaseline,
  Tooltip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import SchoolIcon from "@mui/icons-material/School";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CodeIcon from "@mui/icons-material/Code";
import BuildIcon from "@mui/icons-material/Build";
import PaletteIcon from "@mui/icons-material/Palette";
import SecurityIcon from "@mui/icons-material/Security";
import ApiIcon from "@mui/icons-material/Api";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import DownloadIcon from "@mui/icons-material/Download";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useInView } from "react-intersection-observer";

import ProfilePhoto from "./assets/profile-photo.jpg";
import ResumeFile from "./assets/praveen-kumar-patil-resume.docx?url";
import ThreeBackground from "./components/ThreeBackground";
import Tilt3DCard from "./components/Tilt3DCard";

const EMAIL = "patilpraveen1432@gmail.com";
const PHONE_DISPLAY = "+91 7842753302";
const PHONE_HREF = "tel:+917842753302";
const LINKEDIN = "https://www.linkedin.com/in/praveenkumarpatil7089";
const GITHUB = "https://github.com/praveen-patil-7";

const getTheme = (mode) =>
  createTheme({
    typography: {
      fontFamily: ["Inter", "sans-serif"].join(","),
      h1: { fontWeight: 800 },
      h2: { fontWeight: 800 },
      h3: { fontWeight: 700 },
      h5: { fontWeight: 800 },
      h6: { fontWeight: 700 },
    },
    palette: {
      mode,
      ...(mode === "light"
        ? {
            primary: { main: "#1a73e8" },
            secondary: { main: "#0ea5e9" },
            background: { default: "#f3f7fc", paper: "#ffffff" },
            text: { primary: "#0f172a", secondary: "#475569" },
          }
        : {
            primary: { main: "#38bdf8" },
            secondary: { main: "#818cf8" },
            background: { default: "#070d19", paper: "#111c2d" },
            text: { primary: "#f8fafc", secondary: "#cbd5e1" },
          }),
    },
    shape: { borderRadius: 16 },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 22,
          },
        },
      },
      MuiPaper: { styleOverrides: { root: { borderRadius: 22 } } },
      MuiButton: {
        styleOverrides: {
          root: { textTransform: "none", fontWeight: 600, borderRadius: 12 },
        },
      },
    },
  });

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const STRENGTHS = [
  "React.js and React Native development",
  "REST API integration",
  "Secure authentication with MSAL, OAuth 2, and JWT",
  "Performance optimization and reusable components",
  "Agile delivery with Azure DevOps and Jira",
  "Problem solving on enterprise products",
];

const SKILL_GROUPS = [
  {
    title: "Languages",
    icon: CodeIcon,
    items: ["JavaScript (ES6+)", "TypeScript"],
  },
  {
    title: "Frontend",
    icon: PhoneIphoneIcon,
    items: ["React.js", "React Native", "HTML5", "CSS3", "Redux Toolkit", "Expo"],
  },
  {
    title: "UI",
    icon: PaletteIcon,
    items: ["Material UI", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Authentication",
    icon: SecurityIcon,
    items: ["MSAL", "OAuth 2", "JWT", "PKCE", "Biometrics"],
  },
  {
    title: "API",
    icon: ApiIcon,
    items: ["REST APIs", "Axios"],
  },
  {
    title: "Tools",
    icon: BuildIcon,
    items: ["Git", "GitHub", "Azure DevOps", "Jira", "BrowserStack", "Postman"],
  },
  {
    title: "AI tools",
    icon: AutoAwesomeIcon,
    items: ["Cursor AI", "GitHub Copilot", "ChatGPT", "Claude"],
  },
];

const PROJECTS = [
  {
    title: "Fiscal Mobile & Web Application",
    tag: "Client · Finance",
    desc: "Financial product used on web and mobile for loans, invoices, payments, and account summaries.",
    bullets: [
      "Built the web app in React.js and the mobile app in React Native with Expo.",
      "Implemented Microsoft SSO with MSAL, plus biometric sign-in and secure token handling on mobile.",
      "Integrated REST APIs for loans, credit lines, invoices, auto-debit, and payment processing.",
      "Shipped responsive forms and data tables for transaction history and account summaries.",
    ],
    techStack: ["React.js", "React Native", "Expo", "MSAL", "Material UI", "Axios"],
  },
  {
    title: "Objective Management System",
    tag: "Internal · Performance",
    desc: "Tool for tracking employee objectives, activity, and sprint progress from Azure DevOps.",
    bullets: [
      "Built dashboards, reports, and employee activity views in one place.",
      "Connected Azure DevOps APIs so sprint progress sits next to assigned objectives.",
      "Added comments, screenshot uploads, and reusable UI for objective workflows.",
    ],
    techStack: ["React.js", "Material UI", "Redux Toolkit", "REST APIs"],
  },
  {
    title: "HR & Change Request Management",
    tag: "Internal · Operations",
    desc: "Portals for employee records and for tracking change requests against planned work.",
    bullets: [
      "Designed employee management screens and reporting dashboards for HR.",
      "Built reusable forms and CRUD flows so records stay easy to find and update.",
      "Compared planned and actual hours and exported project status summaries.",
    ],
    techStack: ["React.js", "Material UI", "JavaScript", "Bootstrap"],
  },
];

const EXPERIENCE_POINTS = [
  "Developed enterprise web and mobile applications with React.js and React Native.",
  "Built reusable UI components, responsive forms, dashboards, and reports with Material UI.",
  "Integrated 40+ REST APIs with Axios for financial and enterprise applications.",
  "Implemented Microsoft SSO using MSAL, OAuth 2, PKCE, and JWT authentication.",
  "Developed biometric authentication and secure token management for mobile applications.",
  "Improved performance with lazy loading, memoization, and shared components.",
  "Worked in Agile and Scrum using Azure DevOps, Git, and Jira.",
  "Used Cursor, GitHub Copilot, ChatGPT, and Claude to speed up day-to-day development.",
];

const AnimatedSection = React.forwardRef(function AnimatedSection({ id, children, alternateBg }, ref) {
  const theme = useTheme();
  const { ref: viewRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.08,
  });

  const combinedRef = (node) => {
    viewRef(node);
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <Box
      id={id}
      ref={combinedRef}
      component="section"
      sx={{
        position: "relative",
        zIndex: 1,
        scrollMarginTop: 88,
        py: { xs: 7, md: 10 },
        bgcolor: alternateBg
          ? alpha(theme.palette.background.paper, theme.palette.mode === "dark" ? 0.55 : 0.65)
          : "transparent",
        backdropFilter: alternateBg ? "blur(8px)" : "none",
        opacity: inView ? 1 : 0,
        transform: inView
          ? "perspective(1200px) rotateX(0deg) translate3d(0, 0, 0)"
          : "perspective(1200px) rotateX(10deg) translate3d(0, 42px, -40px)",
        transition: "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <Container maxWidth="lg">{children}</Container>
    </Box>
  );
});

export default function App() {
  const [mode, setMode] = useState("dark");
  const [enable3DScene, setEnable3DScene] = useState(true);
  const theme = useMemo(() => getTheme(mode), [mode]);

  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  const refs = useMemo(
    () =>
      [{ id: "hero", label: "Home" }, ...NAV_ITEMS].reduce((acc, item) => {
        acc[item.id] = React.createRef();
        return acc;
      }, {}),
    []
  );

  const handleScroll = (id) => {
    const node = refs[id]?.current;
    if (node) {
      const y = node.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        className={mode === "dark" ? "dev-theme-bg-dark" : "dev-theme-bg-light"}
        sx={{
          position: "relative",
          minHeight: "100vh",
          overflowX: "hidden",
        }}
      >
        {enable3DScene && <ThreeBackground mode={mode} />}
        <Header
          onNav={handleScroll}
          onToggleColorMode={toggleColorMode}
          currentMode={mode}
          enable3DScene={enable3DScene}
          onToggle3D={() => setEnable3DScene((v) => !v)}
        />
        <Box component="main" sx={{ position: "relative", zIndex: 1 }}>
          <Box id="hero" ref={refs.hero} sx={{ scrollMarginTop: 88 }}>
            <Container maxWidth="lg">
              <Hero onNav={handleScroll} />
            </Container>
          </Box>
          <AnimatedSection ref={refs.about} id="about">
            <About />
          </AnimatedSection>
          <AnimatedSection ref={refs.skills} id="skills" alternateBg>
            <Skills />
          </AnimatedSection>
          <AnimatedSection ref={refs.experience} id="experience">
            <Experience />
          </AnimatedSection>
          <AnimatedSection ref={refs.projects} id="projects" alternateBg>
            <Projects />
          </AnimatedSection>
          <AnimatedSection ref={refs.education} id="education">
            <Education />
          </AnimatedSection>
          <AnimatedSection ref={refs.contact} id="contact" alternateBg>
            <Contact />
          </AnimatedSection>
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

function Header({ onNav, onToggleColorMode, currentMode, enable3DScene, onToggle3D }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen((open) => !open);

  const navLinks = (
    <List>
      {[{ id: "hero", label: "Home" }, ...NAV_ITEMS].map((item) => (
        <ListItem key={item.id} disablePadding>
          <ListItemButton
            sx={{ textAlign: "center" }}
            onClick={() => {
              onNav(item.id);
              setMobileOpen(false);
            }}
          >
            <ListItemText primary={item.label} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backdropFilter: "saturate(180%) blur(14px)",
          bgcolor: currentMode === "light" ? "rgba(255,255,255,0.78)" : "rgba(7, 13, 25, 0.78)",
          color: "text.primary",
          borderBottom: 1,
          borderColor: "divider",
          zIndex: 10,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 1, py: 1 }}>
            <MuiLink
              onClick={() => onNav("hero")}
              sx={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                textDecoration: "none",
                color: "inherit",
                minWidth: 0,
              }}
            >
              <Box
                role="img"
                aria-label="Praveen Kumar Patil"
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  flexShrink: 0,
                  backgroundImage: `url(${ProfilePhoto})`,
                  backgroundSize: "230%",
                  backgroundPosition: "center 10%",
                  bgcolor: "action.hover",
                  boxShadow: "0 0 16px rgba(56, 189, 248, 0.45)",
                }}
              />
              <Typography variant="h6" noWrap sx={{ fontWeight: 800, display: { xs: "none", sm: "block" } }}>
                Praveen Kumar Patil
              </Typography>
            </MuiLink>
            <Box sx={{ flexGrow: 1 }} />
            <Box sx={{ display: { xs: "none", lg: "flex" }, gap: 0.5 }}>
              {NAV_ITEMS.map((item) => (
                <Button key={item.id} onClick={() => onNav(item.id)} sx={{ fontWeight: 600, px: 1.25 }}>
                  {item.label}
                </Button>
              ))}
            </Box>
            <Tooltip title={enable3DScene ? "Toggle 3D WebGL background (On)" : "Toggle 3D WebGL background (Off)"}>
              <IconButton
                onClick={onToggle3D}
                color={enable3DScene ? "primary" : "inherit"}
                aria-label="Toggle 3D background"
              >
                <ViewInArIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Toggle light/dark mode">
              <IconButton onClick={onToggleColorMode} color="inherit" aria-label="Toggle color mode">
                {currentMode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Tooltip>
            <IconButton
              color="inherit"
              aria-label="Open menu"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ display: { lg: "none" } }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", lg: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 260 },
        }}
      >
        {navLinks}
      </Drawer>
    </>
  );
}

function Hero({ onNav }) {
  const theme = useTheme();
  const highlights = [
    { value: "3+ yrs", label: "Enterprise web and mobile", code: "const exp = '3+ yrs';" },
    { value: "40+", label: "REST APIs integrated", code: "await api.connect(40);" },
    { value: "SSO", label: "MSAL, OAuth 2, biometrics", code: "auth.verify('MSAL');" },
  ];

  return (
    <Box
      sx={{
        borderRadius: "28px",
        overflow: "hidden",
        mt: { xs: 3, md: 5 },
        mb: { xs: 2, md: 4 },
        backdropFilter: "blur(16px)",
        background: `linear-gradient(145deg, ${alpha(theme.palette.background.paper, 0.8)}, ${alpha(
          theme.palette.primary.main,
          0.1
        )} 60%, ${alpha(theme.palette.secondary.main, 0.12)})`,
        border: 1,
        borderColor: alpha(theme.palette.primary.main, 0.3),
        boxShadow: `0 28px 65px -15px ${alpha(theme.palette.common.black, 0.5)}`,
      }}
    >
      {/* IDE Window Top Bar */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          px: { xs: 2, md: 3.5 },
          py: 1.25,
          bgcolor: alpha(theme.palette.common.black, theme.palette.mode === "dark" ? 0.38 : 0.06),
          borderBottom: 1,
          borderColor: alpha(theme.palette.primary.main, 0.18),
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#ef4444" }} />
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#f59e0b" }} />
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#22c55e" }} />
          <Typography
            variant="caption"
            className="code-font"
            sx={{ ml: 1.5, color: "text.secondary", fontWeight: 600 }}
          >
            ~/praveen-patil/portfolio/src/Developer.tsx
          </Typography>
        </Stack>
        <Typography
          variant="caption"
          className="code-font"
          sx={{
            color: "primary.main",
            fontWeight: 700,
            display: { xs: "none", sm: "block" },
          }}
        >
          TSX · React 19 · Three.js 3D
        </Typography>
      </Stack>

      <Box sx={{ p: { xs: 2.5, md: 5 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid size={{ xs: 12, md: 7 }}>
          <Chip
            icon={<CodeIcon fontSize="small" />}
            label="<Developer role='React.js & React Native' />"
            color="primary"
            variant="outlined"
            className="code-font"
            sx={{
              fontWeight: 700,
              letterSpacing: 0.2,
              backdropFilter: "blur(8px)",
              bgcolor: alpha(theme.palette.primary.main, 0.08),
            }}
          />
          <Typography
            variant="h2"
            sx={{
              mt: 2,
              fontSize: { xs: "2.1rem", md: "3.15rem" },
              lineHeight: 1.14,
              textShadow:
                theme.palette.mode === "dark"
                  ? "0 8px 30px rgba(56, 189, 248, 0.22)"
                  : "0 4px 16px rgba(26, 115, 232, 0.12)",
            }}
          >
            Enterprise web and mobile apps, built to stay fast and secure.
          </Typography>
          <Typography sx={{ mt: 2.5, fontSize: "1.06rem", color: "text.secondary", maxWidth: 640 }}>
            I design reusable interfaces, connect REST APIs, and ship Microsoft sign-in for financial and internal
            products. Based in Bengaluru, working with React.js, React Native, and TypeScript.
          </Typography>
          <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap" sx={{ mt: 2.5, color: "text.secondary" }}>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <LocationOnIcon fontSize="small" color="primary" />
              <Typography variant="body2">Bengaluru, Karnataka</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <WorkOutlineIcon fontSize="small" color="primary" />
              <Typography variant="body2">Revaan IT Solution · Jul 2023 – Present</Typography>
            </Stack>
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 3.5 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => onNav("projects")}
              endIcon={<OpenInNewIcon />}
              sx={{
                boxShadow: `0 10px 24px ${alpha(theme.palette.primary.main, 0.4)}`,
                "&:hover": {
                  transform: "translateY(-2px)",
                },
              }}
            >
              View projects
            </Button>
            <Button
              variant="outlined"
              size="large"
              component="a"
              href={ResumeFile}
              download="Praveen-Kumar-Patil-Resume.docx"
              startIcon={<DownloadIcon />}
              sx={{ backdropFilter: "blur(8px)" }}
            >
              Download resume
            </Button>
          </Stack>
        </Grid>

        {/* 3D Tilt Profile Photo Hologram Card */}
        <Grid size={{ xs: 12, md: 5 }} sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Tilt3DCard
            maxTilt={14}
            scale={1.03}
            glareOpacity={0.28}
            sx={{
              borderRadius: "28px",
              p: 1.5,
              background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.35)}, ${alpha(
                theme.palette.secondary.main,
                0.15
              )})`,
              border: `1px solid ${alpha(theme.palette.primary.main, 0.4)}`,
              boxShadow: `0 26px 55px ${alpha(theme.palette.primary.main, 0.26)}`,
            }}
          >
            {/* Floating 3D top-left badge */}
            <Paper
              elevation={6}
              className="float-badge-3d"
              sx={{
                position: "absolute",
                top: 18,
                left: -18,
                px: 1.5,
                py: 0.75,
                borderRadius: "14px",
                bgcolor: alpha(theme.palette.background.paper, 0.92),
                backdropFilter: "blur(10px)",
                border: `1px solid ${alpha(theme.palette.primary.main, 0.4)}`,
                zIndex: 4,
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                gap: 0.75,
              }}
            >
              <CodeIcon color="primary" fontSize="small" />
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                React & React Native
              </Typography>
            </Paper>

            {/* Floating 3D bottom-right badge */}
            <Paper
              elevation={6}
              className="float-badge-3d-alt"
              sx={{
                position: "absolute",
                bottom: 22,
                right: -18,
                px: 1.5,
                py: 0.75,
                borderRadius: "14px",
                bgcolor: alpha(theme.palette.background.paper, 0.92),
                backdropFilter: "blur(10px)",
                border: `1px solid ${alpha(theme.palette.secondary.main, 0.45)}`,
                zIndex: 4,
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                gap: 0.75,
              }}
            >
              <SecurityIcon color="secondary" fontSize="small" />
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                MSAL · OAuth 2 · SSO
              </Typography>
            </Paper>

            <Box
              component="img"
              src={ProfilePhoto}
              alt="Praveen Kumar Patil"
              className="pop-3d-sm"
              sx={{
                display: "block",
                width: { xs: 220, md: 270 },
                height: { xs: 290, md: 350 },
                objectFit: "cover",
                objectPosition: "center 18%",
                borderRadius: "22px",
                border: "3px solid",
                borderColor: alpha(theme.palette.background.paper, 0.85),
              }}
            />
          </Tilt3DCard>

          <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2.5 }}>
            <IconButton component="a" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" color="inherit">
              <LinkedInIcon />
            </IconButton>
            <IconButton component="a" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" color="inherit">
              <GitHubIcon />
            </IconButton>
            <IconButton component="a" href={`mailto:${EMAIL}`} aria-label="Email" color="inherit">
              <EmailIcon />
            </IconButton>
            <IconButton component="a" href={PHONE_HREF} aria-label="Phone" color="inherit">
              <PhoneIcon />
            </IconButton>
          </Stack>
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mt: { xs: 2, md: 3 } }}>
        {highlights.map((item) => (
          <Grid size={{ xs: 12, sm: 4 }} key={item.label}>
            <Tilt3DCard maxTilt={10} scale={1.03} sx={{ height: "100%", borderRadius: "20px" }}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.25,
                  bgcolor: alpha(theme.palette.background.paper, 0.72),
                  backdropFilter: "blur(12px)",
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.22)}`,
                  height: "100%",
                  transformStyle: "preserve-3d",
                }}
              >
                <Typography variant="h5" color="primary.main" className="pop-3d-md">
                  {item.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" className="pop-3d-sm" sx={{ mt: 0.5 }}>
                  {item.label}
                </Typography>
                <Typography
                  variant="caption"
                  className="code-font pop-3d-sm"
                  sx={{ display: "block", mt: 1, color: "primary.main", opacity: 0.8 }}
                >
                  {item.code}
                </Typography>
              </Paper>
            </Tilt3DCard>
          </Grid>
        ))}
      </Grid>
      </Box>
    </Box>
  );
}

function About() {
  const theme = useTheme();

  return (
    <>
      <SectionHeading icon={<EmojiEventsIcon />} title="About" subtitle="React.js and React Native for enterprise products" />
      <Grid container spacing={4} alignItems="stretch">
        <Grid size={{ xs: 12, md: 7 }}>
          <Tilt3DCard maxTilt={6} scale={1.01} sx={{ height: "100%", borderRadius: "22px" }}>
            <Paper
              variant="outlined"
              sx={{
                p: { xs: 2.5, md: 3.5 },
                height: "100%",
                bgcolor: alpha(theme.palette.background.paper, 0.75),
                backdropFilter: "blur(14px)",
                borderColor: alpha(theme.palette.primary.main, 0.2),
                transformStyle: "preserve-3d",
              }}
            >
              <Typography className="pop-3d-sm" sx={{ fontSize: "1.08rem", color: "text.secondary", lineHeight: 1.75 }}>
                React.js and React Native developer with 3+ years of experience building enterprise web and mobile
                applications. I work with TypeScript, JavaScript, Redux Toolkit, Material UI, REST APIs, MSAL, OAuth 2,
                and Azure DevOps. Most of my time goes into reusable components, API integration, secure authentication,
                and shipping software that holds up in Agile teams.
              </Typography>
              <Box className="pop-3d-md" sx={{ mt: 3 }}>
                <Button
                  component="a"
                  href={ResumeFile}
                  download="Praveen-Kumar-Patil-Resume.docx"
                  variant="contained"
                  size="large"
                  startIcon={<DownloadIcon />}
                >
                  Download resume
                </Button>
              </Box>
            </Paper>
          </Tilt3DCard>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Tilt3DCard maxTilt={9} scale={1.02} sx={{ height: "100%", borderRadius: "22px" }}>
            <Paper
              variant="outlined"
              sx={{
                p: { xs: 2.5, md: 3.5 },
                height: "100%",
                bgcolor: alpha(theme.palette.background.paper, 0.78),
                backdropFilter: "blur(14px)",
                borderColor: alpha(theme.palette.primary.main, 0.24),
                transformStyle: "preserve-3d",
              }}
            >
              <Typography variant="h6" className="pop-3d-md" sx={{ mb: 2 }}>
                Strengths
              </Typography>
              <Stack spacing={1.5} className="pop-3d-sm">
                {STRENGTHS.map((item) => (
                  <Stack key={item} direction="row" spacing={1.5} alignItems="flex-start">
                    <CheckCircleOutlineIcon sx={{ color: "primary.main", mt: "2px" }} fontSize="small" />
                    <Typography color="text.secondary">{item}</Typography>
                  </Stack>
                ))}
              </Stack>
              <Box sx={{ mt: 2.5, height: 4, borderRadius: 4, bgcolor: alpha(theme.palette.primary.main, 0.25) }} />
            </Paper>
          </Tilt3DCard>
        </Grid>
      </Grid>
    </>
  );
}

function Skills() {
  const theme = useTheme();
  const iconColor = theme.palette.mode === "dark" ? "primary" : "primary";

  return (
    <>
      <SectionHeading icon={<CodeIcon />} title="Skills" subtitle="Hover any card to inspect in 3D space" />
      <Grid container spacing={2.5}>
        {SKILL_GROUPS.map((group) => {
          const Icon = group.icon;
          return (
            <Grid key={group.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Tilt3DCard maxTilt={12} scale={1.03} sx={{ height: "100%", borderRadius: "22px" }}>
                <Card
                  variant="outlined"
                  sx={{
                    height: "100%",
                    bgcolor: alpha(theme.palette.background.paper, 0.78),
                    backdropFilter: "blur(14px)",
                    borderColor: alpha(theme.palette.primary.main, 0.22),
                    boxShadow: `0 14px 34px -10px ${alpha(theme.palette.common.black, 0.3)}`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <CardContent sx={{ p: 3, transformStyle: "preserve-3d" }}>
                    <Stack direction="row" spacing={1.5} alignItems="center" className="pop-3d-md" sx={{ mb: 2 }}>
                      <Avatar
                        sx={{
                          bgcolor: alpha(theme.palette[iconColor].main, 0.16),
                          color: `${iconColor}.main`,
                          boxShadow: `0 6px 16px ${alpha(theme.palette[iconColor].main, 0.28)}`,
                        }}
                      >
                        <Icon fontSize="small" />
                      </Avatar>
                      <Typography variant="h6">{group.title}</Typography>
                    </Stack>
                    <Stack direction="row" flexWrap="wrap" gap={1} className="pop-3d-sm">
                      {group.items.map((skill) => (
                        <Chip
                          key={skill}
                          label={skill}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderColor: alpha(theme.palette.primary.main, 0.35),
                            bgcolor: alpha(theme.palette.primary.main, 0.06),
                          }}
                        />
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Tilt3DCard>
            </Grid>
          );
        })}
      </Grid>
    </>
  );
}

function Experience() {
  const theme = useTheme();
  return (
    <>
      <SectionHeading icon={<WorkOutlineIcon />} title="Experience" subtitle="Revaan IT Solution · July 2023 to present" />
      <Tilt3DCard maxTilt={6} scale={1.01} sx={{ borderRadius: "24px" }}>
        <Paper
          elevation={2}
          sx={{
            p: { xs: 2.5, md: 4 },
            bgcolor: alpha(theme.palette.background.paper, 0.78),
            backdropFilter: "blur(14px)",
            border: `1px solid ${alpha(theme.palette.primary.main, 0.24)}`,
            transformStyle: "preserve-3d",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            className="pop-3d-md"
          >
            <Box>
              <Typography variant="h5">React.js & React Native Developer</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                Revaan IT Solution
              </Typography>
            </Box>
            <Chip label="Jul 2023 – Present" color="primary" variant="outlined" />
          </Stack>
          <Typography className="pop-3d-sm" sx={{ mt: 2, color: "text.secondary", maxWidth: 760 }}>
            I build and maintain client-facing financial software and internal tools. The work covers UI implementation,
            API integration, authentication, and performance on both web and mobile.
          </Typography>
          <Grid container spacing={1.5} className="pop-3d-sm" sx={{ mt: 1.5 }}>
            {EXPERIENCE_POINTS.map((point) => (
              <Grid size={{ xs: 12, md: 6 }} key={point}>
                <Stack direction="row" spacing={1.25} alignItems="flex-start">
                  <CheckCircleOutlineIcon color="primary" fontSize="small" sx={{ mt: "3px" }} />
                  <Typography color="text.secondary">{point}</Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Tilt3DCard>
    </>
  );
}

function Projects() {
  const theme = useTheme();
  return (
    <>
      <SectionHeading icon={<BuildIcon />} title="Projects" subtitle="Products I have designed and shipped" />
      <Stack spacing={3}>
        {PROJECTS.map((project) => (
          <Tilt3DCard key={project.title} maxTilt={7} scale={1.015} sx={{ borderRadius: "24px" }}>
            <Card
              elevation={2}
              sx={{
                bgcolor: alpha(theme.palette.background.paper, 0.8),
                backdropFilter: "blur(16px)",
                border: `1px solid ${alpha(theme.palette.primary.main, 0.24)}`,
                boxShadow: `0 20px 45px -15px ${alpha(theme.palette.common.black, 0.35)}`,
                transformStyle: "preserve-3d",
              }}
            >
              <CardContent sx={{ p: { xs: 2.5, md: 3.5 }, transformStyle: "preserve-3d" }}>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1}
                  justifyContent="space-between"
                  alignItems={{ sm: "center" }}
                  className="pop-3d-md"
                >
                  <Typography variant="h5">{project.title}</Typography>
                  <Chip label={project.tag} size="small" color="primary" variant="outlined" sx={{ alignSelf: "flex-start" }} />
                </Stack>
                <Typography className="pop-3d-sm" sx={{ color: "text.secondary", mt: 1.5, mb: 2 }}>
                  {project.desc}
                </Typography>
                <Stack component="ul" className="pop-3d-sm" sx={{ pl: 2.25, m: 0, gap: 1, color: "text.secondary" }}>
                  {project.bullets.map((bullet) => (
                    <Typography component="li" key={bullet}>
                      {bullet}
                    </Typography>
                  ))}
                </Stack>
                <Stack direction="row" flexWrap="wrap" gap={1} className="pop-3d-md" sx={{ mt: 2.5 }}>
                  {project.techStack.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.14),
                        color: "primary.main",
                        fontWeight: 600,
                      }}
                    />
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Tilt3DCard>
        ))}
      </Stack>
    </>
  );
}

const EDUCATION_ITEMS = [
  {
    degree: "Bachelor of Engineering, Civil Engineering",
    level: "B.E. / Graduation",
    institution: "KSRM College of Engineering, Kadapa, Andhra Pradesh",
    period: "2018 – 2022",
  },
  {
    degree: "Intermediate (MPC / HSC)",
    level: "Class XII / Intermediate",
    institution: "Narayana Junior College, Guntakal, Andhra Pradesh",
    period: "2016 – 2018",
  },
  {
    degree: "Secondary School Certificate (10th / SSC)",
    level: "Class X / SSC",
    institution: "Sri Sad Guru Jyothi E.M School, Konakondla, Andhra Pradesh",
    period: "2016",
  },
];

function Education() {
  const theme = useTheme();
  return (
    <>
      <SectionHeading icon={<SchoolIcon />} title="Education" subtitle="Academic background" />
      <Grid container spacing={2.5}>
        {EDUCATION_ITEMS.map((edu) => (
          <Grid key={edu.degree} size={{ xs: 12, md: 4 }}>
            <Tilt3DCard maxTilt={10} scale={1.025} sx={{ height: "100%", borderRadius: "24px" }}>
              <Paper
                elevation={2}
                sx={{
                  p: { xs: 2.5, md: 3.25 },
                  height: "100%",
                  bgcolor: alpha(theme.palette.background.paper, 0.78),
                  backdropFilter: "blur(14px)",
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.24)}`,
                  transformStyle: "preserve-3d",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Box className="pop-3d-md">
                  <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.16),
                        color: "primary.main",
                        boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.28)}`,
                      }}
                    >
                      <SchoolIcon fontSize="small" />
                    </Avatar>
                    <Chip
                      label={edu.period}
                      size="small"
                      color="primary"
                      variant="outlined"
                      className="code-font"
                      sx={{ fontWeight: 700 }}
                    />
                  </Stack>
                  <Typography
                    variant="caption"
                    className="code-font"
                    sx={{ color: "primary.main", fontWeight: 700, display: "block", mb: 0.5 }}
                  >
                    {edu.level}
                  </Typography>
                  <Typography variant="h6" sx={{ lineHeight: 1.3 }}>
                    {edu.degree}
                  </Typography>
                </Box>
                <Typography color="text.secondary" className="pop-3d-sm" sx={{ mt: 2, fontSize: "0.95rem" }}>
                  {edu.institution}
                </Typography>
              </Paper>
            </Tilt3DCard>
          </Grid>
        ))}
      </Grid>
    </>
  );
}

function Contact() {
  const theme = useTheme();
  const actions = [
    { label: EMAIL, href: `mailto:${EMAIL}`, icon: <EmailIcon />, variant: "contained" },
    { label: PHONE_DISPLAY, href: PHONE_HREF, icon: <PhoneIcon />, variant: "outlined" },
    { label: "Connect on LinkedIn", href: LINKEDIN, icon: <LinkedInIcon />, variant: "outlined", external: true },
    { label: "GitHub", href: GITHUB, icon: <GitHubIcon />, variant: "outlined", external: true },
  ];

  return (
    <>
      <SectionHeading icon={<EmailIcon />} title="Contact" subtitle="Open to React.js and React Native roles" />
      <Tilt3DCard maxTilt={6} scale={1.01} sx={{ borderRadius: "26px" }}>
        <Paper
          elevation={2}
          sx={{
            p: { xs: 3, md: 5 },
            backdropFilter: "blur(16px)",
            background: `linear-gradient(160deg, ${alpha(theme.palette.background.paper, 0.85)}, ${alpha(
              theme.palette.primary.main,
              0.12
            )} 80%)`,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.26)}`,
            transformStyle: "preserve-3d",
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }} className="pop-3d-md">
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                Let&apos;s build something together
              </Typography>
              <Typography sx={{ color: "text.secondary", mb: 2 }}>
                I&apos;m based in Bengaluru and happy to talk about frontend engineering, React Native, and product UI.
                Email, phone, and LinkedIn all reach me.
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ color: "text.secondary" }}>
                <LocationOnIcon fontSize="small" color="primary" />
                <Typography>Bengaluru, Karnataka</Typography>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }} className="pop-3d-sm">
              <Stack spacing={1.5}>
                {actions.map((action) => (
                  <Button
                    key={action.label}
                    variant={action.variant}
                    size="large"
                    startIcon={action.icon}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noreferrer" : undefined}
                    sx={{ justifyContent: "flex-start", py: 1.25 }}
                  >
                    {action.label}
                  </Button>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Tilt3DCard>
    </>
  );
}

function Footer() {
  const theme = useTheme();
  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        zIndex: 1,
        py: 4,
        bgcolor: alpha(theme.palette.background.paper, 0.8),
        backdropFilter: "blur(12px)",
      }}
    >
      <Container maxWidth="lg">
        <Divider sx={{ mb: 3 }} />
        <Stack direction={{ xs: "column", sm: "row" }} alignItems="center" justifyContent="space-between" spacing={2}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Praveen Kumar Patil · Bengaluru
          </Typography>
          <Stack direction="row" spacing={1}>
            <IconButton component="a" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" color="inherit">
              <GitHubIcon />
            </IconButton>
            <IconButton component="a" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" color="inherit">
              <LinkedInIcon />
            </IconButton>
            <IconButton component="a" href={`mailto:${EMAIL}`} aria-label="Email" color="inherit">
              <EmailIcon />
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

function SectionHeading({ icon, title, subtitle }) {
  const theme = useTheme();
  return (
    <Box sx={{ mb: 4 }}>
      <Stack direction="row" spacing={1.25} alignItems="center" flexWrap="wrap">
        <Avatar
          sx={{
            bgcolor: alpha(theme.palette.primary.main, 0.14),
            color: "primary.main",
            width: 42,
            height: 42,
            boxShadow: `0 6px 18px ${alpha(theme.palette.primary.main, 0.25)}`,
          }}
        >
          {icon}
        </Avatar>
        <Typography variant="h4" component="h2">
          {title}
        </Typography>
        <Chip
          label={`<${title.replace(/\s+/g, "")} />`}
          size="small"
          className="code-font"
          sx={{
            ml: 0.5,
            fontWeight: 700,
            color: "primary.main",
            bgcolor: alpha(theme.palette.primary.main, 0.1),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
          }}
        />
      </Stack>
      {subtitle && (
        <Typography sx={{ color: "text.secondary", mt: 1.25, maxWidth: 640 }}>{subtitle}</Typography>
      )}
    </Box>
  );
}
