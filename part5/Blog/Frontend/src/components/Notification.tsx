const Notification = ({ 
    noticationMessage,
    noticationMessageType
}: { 
    noticationMessage: string | null,
    noticationMessageType: 'error' | 'success' | null
}) => {
    if (!noticationMessage) {
        return null
    }

    return (
        <>
            <p className={`notification ${noticationMessageType}`}>
                {noticationMessage}
            </p>
        </> 
    )
}

export default Notification