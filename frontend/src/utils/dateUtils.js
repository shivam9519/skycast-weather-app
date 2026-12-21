export const getDayName = (date) => {

    return new Date(`${date}T12:00:00`).toLocaleDateString(
        "en-US",
        { weekday: "short" }
    );

};