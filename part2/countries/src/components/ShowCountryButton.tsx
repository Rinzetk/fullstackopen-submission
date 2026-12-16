const ShowCountryButton = ({ country, showCountry }: { 
    country: string; 
    showCountry: (countryName: string) => void 
}) => {
  return <button onClick={() => showCountry(country)}>Show</button>;
};

export default ShowCountryButton;