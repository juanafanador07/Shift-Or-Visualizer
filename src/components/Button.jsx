export default function Button({
    className = "",
    disabled = false,
    action = () => { },
    children
}) {
    return (
        <button
            onClick={action}
            disabled={disabled}
            className={`${className} font-bold bg-emerald-600 py-2 px-6 rounded-md transition ring-emerald-900 hover:bg-emerald-700 active:bg-emerald-800 enabled:hover:ring disabled:bg-emerald-950`}
        >
            {children}
        </button>
    )
}