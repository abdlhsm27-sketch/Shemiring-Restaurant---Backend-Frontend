function About() {
  return (
    <>

      <section className="py-12">

        <div className="
          w-[90%] max-w-[1200px]
          mx-auto
        ">

          <h1 className="
            text-3xl font-bold
            text-center
            text-red-900
            mb-8
          ">
            About Us
          </h1>

          <div className="space-y-4">

            <p>
              Shemiring Restaurant was founded with a
              passion for exquisite Filipino cuisine and
              impeccable service. Our story began with a
              dream to create a dining experience where
              every detail matters.
            </p>

            <p>
              Growing up in the Philippines, we were
              surrounded by the sights, smells, and tastes
              of traditional Filipino dishes. Our love for
              food and our culture led us to create a menu
              that showcases the best of Filipino cuisine.
              From the classic Adobo to the sweet and spicy
              Sinigang, we have dishes that will transport
              your taste buds to the Philippines.
            </p>

            <p>
              Our mission is to provide a warm and
              welcoming atmosphere along with dishes
              crafted from the finest ingredients. We take
              pride in sourcing our ingredients from local
              farmers and suppliers to ensure that our
              dishes are always fresh and delicious. We
              also strive to provide exceptional customer
              service to make sure that every guest leaves
              with a smile on their face.
            </p>

            <p>
              We are committed to preserving the rich
              culinary heritage of the Philippines and
              sharing it with the world. Our menu is
              carefully crafted to showcase the diversity
              and complexity of Filipino cuisine. From the
              spicy kick of our dishes to the sweetness of
              our desserts, we have something for everyone.
            </p>

          </div>

        </div>

      </section>

      <section className="pb-12">

        <div className="
          w-[90%] max-w-[1200px]
          mx-auto
        ">

          <img
            src="/public/img/About.jpg"
            alt="Miwagnan's Restaurant Banner"
            className="w-full h-auto block"
          />

        </div>

      </section>

    </>
  );
}

export default About;