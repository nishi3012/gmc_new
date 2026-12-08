const filterIds = ["organizationFilter", "stateFilter", "facilityFilter"];
const resetButton = document.getElementById("resetButton");
const exportButton = document.getElementById("exportButton");

resetButton.addEventListener("click", () => {
    filterIds.forEach((id) => {
        document.getElementById(id).selectedIndex = 0;
    });
});

exportButton.addEventListener("click", () => {
    const csv = [
        ["Metric", "Value"],
        ["Total Patient Registration", "835634494"],
        ["New", "557555094"],
        ["Revisit", "246103656"],
        ["Casualty", "31975744"],
        ["Data through", "06/12/2026"]
    ].map((row) => row.join(",")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "nextgen-ehospital-dashboard.csv";
    link.click();
    URL.revokeObjectURL(link.href);
});
