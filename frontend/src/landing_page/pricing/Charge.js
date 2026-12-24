function Charge({ imgUrl, title, desc }) {
  return (
    <div className="col p-10 mx-5">
      <img src={imgUrl} />
      <h3 className="mb-5">{title}</h3>
      <p className="mt-5">{desc}</p>
    </div>
  );
}

export default Charge;
