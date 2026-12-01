function VisitSection() {
  return (
    <section className="visit-section page-width" id="visit" aria-labelledby="visit-title">
      <div className="shop-image">
        <img
          src="/img-17-11.jpg"
          alt="A flower shop storefront surrounded by flowers and plants"
        />
      </div>
      <div className="visit-copy">
        <h2 id="visit-title">Visit Our Shop</h2>
        <address>
          123 Flower Street<br />
          Garden District<br />
          Bloomington, BT 45578
        </address>
        <p className="opening-hours">
          Open Monday to Saturday<br />
          9:00 AM - 6:00 PM
        </p>
      </div>
    </section>
  );
}

export default VisitSection;
