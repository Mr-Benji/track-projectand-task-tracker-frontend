function Message({text, ok }) {
    if (!text) return null;
    return (
        <p
        className={
            ok
            ? "mt-4  rounded bg-green-100 text-green-800 font-semibold"
            : "mt-4 p-3 rounded bg-red-100 text-red-800 font-semibold"

        }
        >
            {text}  
        </p>
    );
}
export default Message;