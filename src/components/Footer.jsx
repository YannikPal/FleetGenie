const Footer = () => {
  const date = new Date();
  return (
    <div className="bg-dark text-white py-3 fixed-bottom text-center">
      <small>
        <i>FleetGenie &copy; {date.getFullYear()}</i>
      </small>
    </div>
  );
};

export default Footer;
