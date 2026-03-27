import { Box, useMediaQuery, useTheme, AppBar, Toolbar} from "@mui/material";
import { Sidebar } from "../ui/navigation/Sidebar";

interface Props {
  children?: React.ReactNode;
}

export const LayoutAdmin: React.FC<Props> = ({ children }) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  const sideMenuOpen = true;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', overflow: 'hidden' }}>
      <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar>Sistema Admin</Toolbar>
      </AppBar>

      {!isSmallScreen && sideMenuOpen && <Sidebar />}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          mt: 8, 
          ml: !isSmallScreen && sideMenuOpen ? '10px' : 0,
          px: 2,
          width: 'auto',
          overflowX: 'hidden',
          transition: 'margin 0.3s ease',
        }}
      >
          {children}
      </Box>
    </Box>
  );
};
