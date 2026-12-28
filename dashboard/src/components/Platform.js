function Platform({ imgUrl, desc }) {
  return (
    <center>
      <img src={imgUrl} alt={desc} className="mb-5" style={{ width: "40%" }} />
      <h3 className="text-center" style={{ color: "#606060" }}>
        {desc}
      </h3>
    </center>
  );
}

export default Platform;
