"use client";

import styles from "./PropertyPage.module.css";

export default function PropertyPage() {
  return (
    <>
      {/* NAVBAR */}
      <header className={styles.navbar}>
        <div className={styles.logo}>
          <img src="/image/realnest.png" alt="Realnest Logo" className={styles.logoImg} />
          Realnest
        </div>

        <nav className={styles.navLinks}>
          <a href="#">Home</a>
          <a href="#">About us</a>
          <a href="#">Property</a>
          <a href="#">Agents</a>
          <a href="#">Blog</a>
        </nav>

        <div className={styles.contactBtn}>Contact Us</div>
      </header>

      {/* MAIN CONTENT */}
      <div className={styles.container}>
        {/* Image Gallery */}
        <div className={styles.gallery}>
          <img src="/image/background.png" alt="Veloura Residences" />
        </div>

        {/* Content Grid: Description on left, Agent Card on right */}
        <div className={styles.contentGrid}>
          {/* Left Side - Property Info */}
          <div className={styles.propertyContent}>
            <h1 className={styles.propertyTitle}>Veloura Residences</h1>

            <div className={styles.propertyMeta}>
              <span>📍 Miami, Florida, celinam delware 2098</span>
              <span>⭐ 5.0</span>
              <span className={styles.price}>$4050 USD</span>
            </div>

            <h2 className={styles.sectionTitle}>Description:</h2>
            <p className={styles.description}>
              Discover this modern 3-bedroom apartment located in the heart of the city,
              offering a perfect blend of comfort and convenience. Enjoy breathtaking skyline
              views, an open-concept kitchen, spacious living areas, and a private balcony ideal for relaxing evenings.
            </p>

            <h2 className={styles.sectionTitle}>Key Features:</h2>
            <h3 className={styles.amenitiesTitle}>Amenities</h3>

            <div className={styles.features}>
              <div className={styles.featureItem}>🛏 2 Beds</div>
              <div className={styles.featureItem}>🛁 3 Baths</div>
              <div className={styles.featureItem}>🏠 10k sq ft</div>
              <div className={styles.featureItem}>🚭 Smocking Area</div>
              <div className={styles.featureItem}>🍳 Kitchen</div>
              <div className={styles.featureItem}>🌴 balcony</div>
              <div className={styles.featureItem}>📶 Wifi</div>
              <div className={styles.featureItem}>🚗 Parking Area</div>
            </div>
          </div>

          {/* Right Side - Agent + Form */}
          <div className={styles.agentCard}>
            <div className={styles.agentProfile}>
              <img src="/image/alex ripon.png" alt="Alex Ripon" />
              <div>
                <div className={styles.agentName}>Alex Ripon</div>
                <div className={styles.agentEmail}>example@gamil.com</div>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Full Name</label>
              <input type="text" defaultValue="Jone Doe" />
            </div>

            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input type="email" defaultValue="yourmail@gmail.com" />
            </div>

            <div className={styles.formGroup}>
              <label>Phone</label>
              <input type="text" defaultValue="+880" />
            </div>

            <div className={styles.formGroup}>
              <label>Message</label>
              <textarea placeholder="Write here..."></textarea>
            </div>

            <button className={styles.sendBtn}>Send Message</button>
          </div>
        </div>
      </div>
    </>
  );
}
