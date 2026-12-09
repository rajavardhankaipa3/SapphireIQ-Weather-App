import {Typography,Button} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";
function ButtonTest()
{
  return(
    <div>
      <Button variant="contained" color="error" startIcon={<DeleteIcon />}>
        Delete
      </Button>
      <Button variant="contained" color="success" endIcon={<SendIcon />}>
        Submit
      </Button>
      <Button variant="outlined" disabled>
        Disabled
      </Button>
    </div>
  );
}
export default ButtonTest;