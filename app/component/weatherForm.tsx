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
        <form  onSubmit={handleSubmit} className="flex justify-center gap-4 py-4 px-6">
             <input 
                type="text" 
                placeholder="Enter city name"
                onChange={handleChange}
                value={city} 
                className="p-2 max-w-full min-w-2/4 border bg-white opacity-60 text-black rounded-full focus:outline-none 
                            focus:ring-2 focus:ring-gray-400 ease-in-out duration-150"
            />
                {/* <button className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 ease-in-out duration-150">
                    Get weather
                </button> */}
        </form>
    )
}

