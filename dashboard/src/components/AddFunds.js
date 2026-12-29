import React, { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";

export default function AddFunds({ handleAdd }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted value:", Number(value));
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        position: "absolute",
        right: "450px",
        bottom: "0",
        backgroundColor: "rgb(231, 231, 231)",
        width: "300px",
        height: "100px",
        borderRadius: "1rem",
        padding: "2rem",
      }}
    >
      <h2 style={{ color: "rgb(25, 118, 210)" }}>Add Amount</h2>
      <Stack direction="row" spacing={2} alignItems="center">
        <TextField
          label="Enter Number"
          type="number"
          variant="outlined"
          size="small"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          slotProps={{
            htmlInput: {
              min: 0,
              step: 1,
            },
          }}
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={value === ""}
        >
          Add
        </Button>
        <Button
          type="button"
          variant="contained"
          sx={{
            color: "white",
            backgroundColor: "gray",
          }}
          onClick={handleAdd}
        >
          Cancel
        </Button>
      </Stack>
    </form>
  );
}
