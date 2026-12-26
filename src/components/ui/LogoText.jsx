const LogoText = ({ className = "text-3xl" }) => {
    // T-E-D-D-Y (Red, Blue, Orange, Green, Purple)
    // K-I-D-S (Yellow, DarkBlue, Red, Green)
    const letters = [
        { char: "T", color: "text-red-500" },
        { char: "E", color: "text-sky-500" },
        { char: "D", color: "text-orange-400" },
        { char: "D", color: "text-green-500" },
        { char: "Y", color: "text-purple-500" },
        { char: " ", color: "" },
        { char: "K", color: "text-yellow-400" },
        { char: "I", color: "text-blue-600" },
        { char: "D", color: "text-red-500" },
        { char: "S", color: "text-green-600" },
    ];

    return (
        <span className={`font-['Fredoka'] font-semibold tracking-wide ${className} flex`}>
            {letters.map((item, index) => (
                <span key={index} className={item.color}>
                    {item.char === " " ? "\u00A0" : item.char}
                </span>
            ))}
        </span>
    );
};

export default LogoText;
