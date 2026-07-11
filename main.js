document.addEventListener("DOMContentLoaded", showPieChart);

function showPieChart() {
    console.log("pie-chart on load");

    let sliceMCD = { size: 230, color: "mediumaquamarine"};
    let sliceCCCC = { size: 270, color: "skyblue"};
    let slicePPP = { size: 50, color: "cyan"};
    let sliceDAD = { size: 450, color: "lightcoral"};

    const values = [sliceMCD.size, sliceCCCC.size, slicePPP.size, sliceDAD.size];

    const total = values.reduce((acc, val) => acc + val, 0);

    let startAngle = 0;

    // Values of the pie chart %

    const canvas = document.getElementById("pie-chart");
    const ctx = canvas.getContext("2d");

    // Calculate angles

    values.forEach((value, index) => {

        const angle = (value / total) * Math.PI * 2;
    
        //Draw a slice
        ctx.beginPath();
        ctx.moveTo(canvas.width  / 2, canvas.height / 2);
        ctx.arc(
            canvas.width / 2,
            canvas.height / 2,
            canvas.width / 2,
            startAngle,
            startAngle + angle
        );
        ctx.closePath();

        // Set slice color
        ctx.fillStyle = 
        index === 0 ? sliceMCD.color : 
        index === 1 ? sliceCCCC.color : 
        index  === 2 ? slicePPP.color : 
        sliceDAD.color;
        ctx.fill();

        startAngle += angle;
    });
    

    // show legend
    
    const legend = document.getElementById("pie-chart-legend");

    legend.innerHTML = `
  <div class="legend-item">
    <div class="legend-color" style="background-color:${sliceMCD.color}"></div>
    <span>MCD Party 23%</span>
  </div>
  <div class="legend-item">
    <div class="legend-color" style="background-color:${sliceCCCC.color}"></div>
    <span>CCCC Party 27%</span>
  </div>
  <div class="legend-item">
    <div class="legend-color" style="background-color:${slicePPP.color}"></div>
    <span>PPP Party 5%</span>
  </div>
  <div class="legend-item">
    <div class="legend-color" style="background-color:${sliceDAD.color}"></div>
    <span>DAD Party 45%</span>
  </div>
    `;
}
