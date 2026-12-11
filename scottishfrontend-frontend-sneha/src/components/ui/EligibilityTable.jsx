import React from "react";

const EligibilityTable = ({ description }) => {
  if (!description) return null;

  const parser = new DOMParser();
  const doc = parser.parseFromString(description, "text/html");

  const table = doc.querySelector("table");

  if (!table) return null;

  const rows = [...table.querySelectorAll("tr")];

  const headers = [...rows[0].querySelectorAll("td, th")].map((cell) =>
    cell.textContent.trim()
  );

  const data = rows.slice(1).map((row) => {
    const cells = [...row.querySelectorAll("td")];
    return cells.map((cell) => cell.textContent.trim());
  });

  return (
    <div className="eligibility-criteria mb-4">
      <div className="custom-flex-table">
        <div className="table-header">
          {headers.map((header, index) => (
            <div className="header-cell" key={`header-${index}`}>
              {header}
            </div>
          ))}
        </div>

        {data.map((rowCells, rowIndex) => (
          <div className="table-row" key={`row-${rowIndex}`}>
            {rowCells.map((cell, cellIndex) => (
              <div className="data-cell" key={`cell-${cellIndex}`}>
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EligibilityTable;
