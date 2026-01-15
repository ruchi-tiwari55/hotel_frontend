const ImageCards = () => {
  const images = [
    {
      id: 1,
      title: "Deluxe Room",
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    },
    {
      id: 2,
      title: "Luxury Room",
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    },
    {
      id: 3,
      title: "Premium Room",
      img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    },
    {
      id: 4,
      title: "Suite Room",
      img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    },
    {
      id: 5,
      title: "Sea View Room",
      img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    },
    {
      id: 6,
      title: "Family Room",
      img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    },
    {
      id: 7,
      title: "Classic Room",
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    },
    {
      id: 8,
      title: "Executive Room",
      img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af",
    },
    {
      id: 9,
      title: "Royal Room",
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    },
    {
      id: 10,
      title: "Garden View Room",
      img: "https://images.unsplash.com/photo-1590490360182-c33d57733427",
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Room Gallery</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
        {images.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={item.img}
              alt={item.title}
              className="h-40 w-full object-cover hover:scale-110 transition duration-300"
            />

            <div className="p-3 text-center">
              <h3 className="text-sm font-semibold">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageCards;
