const TourSearch = () => {
  return (
    <section className="tour-search-container mt-16 lg:mt-28 w-[86%] m-auto">
      <h3 className="title text-center text-3xl uppercase font-bold tracking-[1px] text-[#193555]">
        search for tour
      </h3>
      <div className="flex items-center flex-col md:flex-row md:items-end justify-between gap-6 w-full py-6 my-5 overflow-hidden">
        <div className="flex flex-col md:w-1/5 w-5/5">
          <select
            defaultValue=""
            className="bg-transparent capitalize text-gray-600 border-b-2 border-blue-900 focus:outline-none py-5"
          >
            <option value="">activity</option>
            <option>hiking</option>
            <option>camping</option>
            <option>skiing</option>
          </select>
        </div>

        <div className="flex flex-col md:w-1/5 w-5/5">
          <select
            defaultValue=""
            className="bg-transparent capitalize text-gray-600 border-b-2 border-blue-900 focus:outline-none py-5"
          >
            <option value="">destination</option>
            <option>italy</option>
            <option>switzerland</option>
            <option>norway</option>
          </select>
        </div>

        <div className="flex flex-col md:w-1/5 w-5/5">
          <select
            defaultValue=""
            className="bg-transparent capitalize text-gray-600 border-b-2 border-blue-900 focus:outline-none py-5"
          >
            <option value="">duration</option>
            <option>1 week</option>
            <option>2 weeks</option>
            <option>1 month</option>
          </select>
        </div>

        <div className="flex flex-col md:w-1/5 w-5/5">
          <input
            type="date"
            className="bg-transparent capitalize text-gray-600 border-b-2 border-blue-900 focus:outline-none py-5"
          />
        </div>

        <button className="bg-[#1e3a8a] text-white font-bold px-6 py-4 uppercase text-sm md:w-1/5 w-5/5 cursor-pointer">
          search
        </button>
      </div>
    </section>
  );
};

export default TourSearch;
