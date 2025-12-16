// Exercise 3
const dateofBirth = "28/11/1992"

const getStudentName = () => {
    return "Fiza"
}

const getCampusName = () => {
    return "Docklands Campus"
}

exports.getName = getStudentName
exports.getLocation = getCampusName
exports.dob = dateofBirth

exports.getStudentgrade = (marks) => {
    if (marks > 50 && marks < 70) return (" B Grade")
        else return ("A Grade")
}