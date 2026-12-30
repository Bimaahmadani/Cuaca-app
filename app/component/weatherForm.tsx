 interface WeatherFormProps {
        city: string;
        setCity: (city: string)=> void
        fetchWeather: () => Promise<void>;
    };

export default function WeatherForm({ city, setCity, fetchWeather }: WeatherFormProps ) {

    function handleChange(e : React.ChangeEvent<HTMLInputElement>) {
        setCity(e.target.value);
    };

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
            e.preventDefault();
            fetchWeather();
            setCity("");
    }

    return(
        <div className="flex w-full col-span-3">
                <form  onSubmit={handleSubmit} className="flex flex-col gap-2 justify-center items-center w-1/6 px-4 py-4 border-2 border-gray-400 bg-gray-100/40  rounded-2xl">
                    <label htmlFor="city" className="text-gray-100 font-bold text-md">
                        Choose your Location
                    </label>
                    <input 
                        type="text" 
                        placeholder="Enter your location..."
                        onChange={handleChange}
                        value={city}
                        className="px-2 py-1 w-full bg-gray-600/80 rounded-full focus:outline-none text-sm 
                                   text-gray-100 focus:ring-2 focus:ring-gray-400 ease-in-out duration-150"
                    />
                        {/* <button className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 ease-in-out duration-150">
                            Get weather
                        </button> */}
                </form>
        </div>
       
    )
}

