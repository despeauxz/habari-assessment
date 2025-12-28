import moment from "moment";

const formatMessageTime = (timestamp) => {
    const msgTime = moment(timestamp);
    const now = moment();

    if (msgTime.isSame(now, "day")) {
        // Same day → show only time
        return msgTime.format("h:mm A");
    } else {
        // Different day → show date + time
        return msgTime.format("MMM D, h:mm A");
    }
};

export { formatMessageTime };
