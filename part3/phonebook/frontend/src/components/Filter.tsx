const Filter = ({ filtername, handleFilterNameChange }: { 
    filtername: string, 
    handleFilterNameChange: (event: React.ChangeEvent<HTMLInputElement>) => void }
) => {
    return (
        <div>
            filter shown with <input value={filtername} onChange={handleFilterNameChange} />
        </div>
    )
}

export default Filter