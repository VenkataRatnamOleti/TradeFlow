import {
  TextField,
  Button,
  FormControlLabel,
  Radio,
  Link,
} from "@mui/material";
function Buy() {
  return (
    <div
      className="container"
      style={{
        width: "700px",
        position: "absolute",
        bottom: "-5px",
        right: "200px",
        borderRadius: "1rem",
        zIndex: "3",
        backgroundColor: "white",
        boxShadow: "0 0 1px",
      }}
    >
      <div className="col">
        <div
          style={{
            backgroundColor: "rgb(25, 118, 210)",
            color: "white",
            padding: "0.25rem",
          }}
        >
          <h2>Buy ONGC nse x 1 Qty</h2>
          <input type="radio" />
          <label>BSE &#8377; 212.75</label>
          <input type="radio" />
          <label>NSE &#8377; 212.70</label>
        </div>
        <div>
          <p>Regular Cover AMO</p>
        </div>
        <hr />
        <div className="col">
          <div className="row">
            <div className="col">
              <FormControlLabel
                value="intraday"
                control={<Radio />}
                label="Intraday"
              />
            </div>
            <div className="col">
              <FormControlLabel
                value="longterm"
                control={<Radio />}
                label="Longterm"
              />
            </div>
          </div>
          <div className="row">
            <div className="col">
              <TextField
                id="outlined-basic"
                label="Quantity"
                variant="outlined"
                type="number"
              />
              <br />
              <Link href="">More</Link>
            </div>
            <div className="col">
              <TextField
                id="outlined-basic"
                label="Price"
                variant="outlined"
                type="number"
              />
              <br />
              <FormControlLabel
                value="market"
                control={<Radio />}
                label="Market"
              />
              <FormControlLabel
                value="limit"
                control={<Radio />}
                label="Limit"
              />
            </div>
            <div className="col">
              <TextField
                id="outlined-basic"
                label="Trigger Price"
                variant="outlined"
                type="number"
                disabled
              />
              <br />
              <FormControlLabel value="sl" control={<Radio />} label="SL" />
              <FormControlLabel value="slm" control={<Radio />} label="SL-M" />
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
            <Button variant="contained">Buy</Button>
            <Button
              variant="contained"
              disableElevation
              sx={{
                backgroundColor: "#bebebe",
                color: "#424242",
                textTransform: "none",
                fontWeight: "500",
                borderRadius: "4px",
                px: 3,
                py: 1,
                "&:hover": {
                  backgroundColor: "#b4b4b4",
                },
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Buy;
