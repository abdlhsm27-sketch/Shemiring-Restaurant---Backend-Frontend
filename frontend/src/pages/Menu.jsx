const menuSections = [
  {
    title: "Appetizers",

    items: [
      {
        name: "Seafood Lumpia",
        price: 120,
        image: "/public/img/Seafood Lumpia.jpg",
        description:
          "Fried spring rolls with vegetables and sometimes meat or shrimp."
      },
      {
        name: "Shrimp Tempura",
        price: 100,
        image: "/public/img/Shrimp Tempura.jpg",
        description:
          "Stir-fried rice flour noodles with vegetables and sometimes meat or seafood."
      },
      {
        name: "Seafood Boil",
        price: 80,
        image: "/public/img/Seafood Boil.jpg",
        description:
          "Boiled quail eggs coated with a mixture of flour, water, and food coloring, then deep-fried."
      }
    ]
  },

  {
    title: "Main Courses",

    items: [
      {
        name: "Adobo",
        price: 180,
        image: "/img/adobo.png",
        description:
          "Meat or seafood cooked in vinegar, soy sauce, garlic, and bay leaves."
      },
      {
        name: "Lechon Kawali",
        price: 150,
        image: "/public/img/kawali.png",
        description:
          "Deep-fried pork belly served with liver sauce and vegetables."
      },
      {
        name: "Sinigang",
        price: 120,
        image: "/public/img/Sinigang.png",
        description:
          "Sour soup made with tamarind broth and various vegetables and proteins."
      }
    ]
  },

  {
    title: "Desserts",

    items: [
      {
        name: "Leche Flan",
        price: 90,
        image: "/public/img/Leche Flan.jpg",
        description:
          "Creamy custard pudding topped with a caramel sauce."
      },
      {
        name: "Maja Blanca",
        price: 80,
        image: "/public/img/maja.png",
        description:
          "Coconut pudding flavored with vanilla and pandan."
      },
      {
        name: "Halo-Halo",
        price: 100,
        image: "/public/img/Halo-Halo.jpg",
        description:
          "Shaved ice dessert flavored with sweetened beans, fruits, and milk, topped with a scoop of ice cream."
      }
    ]
  }
];

function Menu() {
  return (
    <section className="py-12">

      <div className="
        w-[90%] max-w-[1200px]
        mx-auto
      ">

        <h1 className="
          text-3xl font-bold
          text-center
          text-red-900
          mb-10
        ">
          Our Menu
        </h1>

        {menuSections.map((section) => (

          <div
            key={section.title}
            className="mb-10"
          >

            <h2 className="
              text-2xl font-bold
              text-red-900
              border-b-2 border-red-900
              pb-2 mb-5
            ">
              {section.title}
            </h2>

            <ul className="
              list-none
              space-y-4
            ">

              {section.items.map((item) => (

                <li
                  key={item.name}
                  className="
                    flex flex-col
                    md:flex-row
                    items-center
                    md:items-start
                    bg-white
                    p-4
                    rounded-lg
                    shadow-md
                  "
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="
                      w-full
                      md:w-[100px]
                      h-[200px]
                      md:h-[100px]
                      object-cover
                      rounded-md
                      mb-4
                      md:mb-0
                      md:mr-4
                      flex-shrink-0
                    "
                  />

                  <div className="flex-1 w-full">

                    <div className="
                      flex justify-between
                      items-center gap-4
                    ">

                      <span className="font-bold">
                        {item.name}
                      </span>

                      <span className="
                        text-red-900
                        font-semibold
                        whitespace-nowrap
                      ">
                        PHP {item.price}
                      </span>

                    </div>

                    <p className="
                      mt-2
                      text-gray-700
                    ">
                      {item.description}
                    </p>

                  </div>

                </li>

              ))}

            </ul>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Menu;