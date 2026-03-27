import { CreditScore } from "@mui/icons-material";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";

interface TransaccionCardProps {
  title: string;
  description: string;
  onClick?: () => void;
}
export const TransaccionCard = ({
  title,
  description,
  onClick,
}: TransaccionCardProps) => (
  <Card sx={{ borderRadius: 3 }}>
    <CardContent>
      <Box display="flex" alignItems="center" mb={1}>
        <CreditScore fontSize="medium" sx={{mr:2}}/>
        <Typography variant="subtitle2" fontWeight={600}>
          {title}
        </Typography>
      </Box>
      <Typography variant="body2" sx={{ fontSize: 14, mb: 2 }}>
        {description}
      </Typography>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button variant="contained" onClick={onClick} >
          Efectuar
        </Button>
      </Box>
    </CardContent>
  </Card>
);
