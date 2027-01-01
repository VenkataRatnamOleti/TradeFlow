import {
  TextField,
  Button,
  FormControlLabel,
  Radio,
} from "@mui/material";

function Buy({ method }) {
  const blackRadioStyles = {
    color: "white",
    "&.Mui-checked": {
      color: "white",
    },
    "&:hover": {
      backgroundColor: "rgba(0, 0, 0, 0.04)",
    },
  };

  const textFieldStyles = {
    width: "400px",
  };

  return (
    <div
      className="container"
      style={{
        width: "700px",
        position: "absolute",
        bottom: "5px",
        right: "200px",
        zIndex: "3",
        backgroundColor: "white",
        boxShadow: "0 0 1px",
      }}
    >
      <form>
      <div className="col container">
        <div
          style={{
            backgroundColor: "rgb(25, 118, 210)",
            color: "white",
            padding: "1rem",
            fontSize: "16px",
          }}
        >
          <h2 style={{ margin: "0" }}>
            Buy ONGC{" "}
            <span
              style={{
                fontSize: "12px",
                margin: "0",
                padding: "0",
                display: "inline",
              }}
            >
              NSE
            </span>{" "}
            x 1 Qty
          </h2>
        </div>
        <hr />
        <div className="col" style={{ padding: "1rem" }}>
          <div className="row">
              <FormControlLabel
                htmlFor="type"
                value="intraday"
                control={<Radio />}
                label="Position"
              />
              <FormControlLabel
              htmlFor="type"
                value="longterm"
                control={<Radio />}
                label="Holding"
              />
          </div>
          <div className="row">
            <div className="col">
              <TextField
                id="outlined-basic"
                label="Quantity"
                variant="outlined"
                type="number"
                sx={textFieldStyles}
              />
            </div>
          </div>
        </div>
        <div
          className="row"
          style={{ backgroundColor: "#eeeeee", height: "200px" }}
        >
          <div className="col-3">
            <h3>Margin required &#8377; 140.65</h3>
          </div>
          <div className="col-6"></div>
          <div className="col-3">
            <Button variant="contained" style={{ margin: "5px" }}>
              Buy
            </Button>
            <Button
              variant="contained"
              disableElevation
              sx={{
                backgroundColor: "#bebebe",
                color: "#424242",
                textTransform: "none",
                fontWeight: "500",
                borderRadius: "4px",
                mx: 1,
                px: 3,
                py: 0.75,
                "&:hover": {
                  backgroundColor: "#b4b4b4",
                },
              }}
              onClick={method}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
      </form>
    </div>
  );
}

export default Buy;
