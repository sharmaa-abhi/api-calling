import axios from "axios";
import React, { useEffect, useState } from "react";
import { Navbar } from "./component/Navbar";
import { Footer } from "./component/Footer";

const App = () => {
  const [data, setData] = useState([]);

  const getData = async () => {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=30",
    );

    setData(response.data);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-5">
        <h3 className="text-3xl text-center bold ">Image Gallery</h3>
        {/* <button
          onClick={getData}
          className="bg-teal-500 border-fuchsia-400 border-2 text-white px-4 py-2 rounded text-3xl  "
        >
          Get Data
        </button> */}
      </div>
      <div className="p-5 mt-5  bg-gray-950 text-blue-500">
        {data.map(function (_el, idx) {
          return (
            <div
              key={idx}
              className="mb-5 flex  gap-5 px-5 py-3 bg-[#f3e5ab] rounded "
            >
              <img src={_el.download_url} alt="" className="w-40 h-30 " />
              <h3>{_el.author}</h3>
            </div>
          );
        })}
      </div>
      <Footer />
    </>
  );
};

export default App;
