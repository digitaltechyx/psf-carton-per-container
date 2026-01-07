// Container dimensions in inches (interior dimensions)
const CONTAINER_SIZES = {
    '20ft': { length: 232, width: 92, height: 94 }, // 20' Container: 19'4" x 7'8" x 7'10"
    '40ft': { length: 473, width: 92, height: 94 }, // 40' Container: 39'5" x 7'8" x 7'10"
    '40ft-hc': { length: 473, width: 92, height: 106 } // 40' High-cube: 39'5" x 7'8" x 8'10"
};

// Convert feet to inches
function feetToInches(feet) {
    return feet * 12;
}

// Convert inches to centimeters
function inchesToCm(inches) {
    return inches * 2.54;
}

// Convert centimeters to inches
function cmToInches(cm) {
    return cm / 2.54;
}

// Calculate maximum cartons that can fit in a container
function calculateMaxCartons(containerL, containerW, containerH, cartonL, cartonW, cartonH) {
    if (containerL <= 0 || containerW <= 0 || containerH <= 0 ||
        cartonL <= 0 || cartonW <= 0 || cartonH <= 0) {
        return { max: 0, arrangement: null };
    }
    
    let maxCartons = 0;
    let bestArrangement = null;
    
    // Try all 6 possible orientations of the carton
    const orientations = [
        [cartonL, cartonW, cartonH],
        [cartonL, cartonH, cartonW],
        [cartonW, cartonL, cartonH],
        [cartonW, cartonH, cartonL],
        [cartonH, cartonL, cartonW],
        [cartonH, cartonW, cartonL]
    ];
    
    orientations.forEach(([l, w, h], index) => {
        // Calculate how many fit in each dimension
        const fitLength = Math.floor(containerL / l);
        const fitWidth = Math.floor(containerW / w);
        const fitHeight = Math.floor(containerH / h);
        
        const total = fitLength * fitWidth * fitHeight;
        
        if (total > maxCartons) {
            maxCartons = total;
            bestArrangement = {
                orientation: index + 1,
                dimensions: { length: l, width: w, height: h },
                fit: { length: fitLength, width: fitWidth, height: fitHeight },
                utilization: {
                    length: (fitLength * l / containerL * 100).toFixed(1),
                    width: (fitWidth * w / containerW * 100).toFixed(1),
                    height: (fitHeight * h / containerH * 100).toFixed(1)
                }
            };
        }
    });
    
    return { max: maxCartons, arrangement: bestArrangement };
}

// Format the result details
function formatResultDetails(arrangement, unit) {
    if (!arrangement) return '';
    
    const { dimensions, fit, utilization } = arrangement;
    let dimensionText = '';
    let unitLabel = '';
    
    if (unit === 'foot') {
        const l = (dimensions.length / 12).toFixed(2);
        const w = (dimensions.width / 12).toFixed(2);
        const h = (dimensions.height / 12).toFixed(2);
        dimensionText = `${l} × ${w} × ${h}`;
        unitLabel = 'ft';
    } else { // inches
        dimensionText = `${dimensions.length.toFixed(2)} × ${dimensions.width.toFixed(2)} × ${dimensions.height.toFixed(2)}`;
        unitLabel = 'in';
    }
    
    return `
        <div style="margin-top: 12px;">
            <p><strong>Optimal Arrangement:</strong></p>
            <p>Carton orientation: ${dimensionText} ${unitLabel}</p>
            <p>Fits: ${fit.length} × ${fit.width} × ${fit.height} cartons</p>
            <p style="margin-top: 12px;"><strong>Space Utilization:</strong></p>
            <p>Length: ${utilization.length}% | Width: ${utilization.width}% | Height: ${utilization.height}%</p>
        </div>
    `;
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const resultDiv = document.getElementById('result');
    const resultValue = document.getElementById('result-value');
    const resultDetails = document.getElementById('result-details');
    
    // Get input fields
    const containerSize = document.getElementById('container-size');
    const identicalCartons = document.getElementById('identical-cartons');
    const dimensionUnit = document.getElementById('dimension-unit');
    
    // Carton dimension inputs
    const cartonLength = document.getElementById('carton-length');
    const cartonWidth = document.getElementById('carton-width');
    const cartonHeight = document.getElementById('carton-height');
    
    // Reset function
    function resetForm() {
        containerSize.value = '';
        identicalCartons.value = '';
        dimensionUnit.value = 'foot';
        cartonLength.value = '';
        cartonWidth.value = '';
        cartonHeight.value = '';
        resultDiv.classList.add('hidden');
    }
    
    // Reset button handler
    resetBtn.addEventListener('click', resetForm);
    
    // Calculate on button click
    calculateBtn.addEventListener('click', function() {
        // Validate container size
        if (!containerSize.value) {
            alert('Please select a container size');
            containerSize.focus();
            return;
        }
        
        // Validate identical cartons
        if (!identicalCartons.value) {
            alert('Please select whether all cartons are identical');
            identicalCartons.focus();
            return;
        }
        
        // Get container dimensions
        const container = CONTAINER_SIZES[containerSize.value];
        if (!container) {
            alert('Invalid container size selected');
            return;
        }
        
        // Get carton dimensions based on unit
        const unit = dimensionUnit.value;
        let boxL_inches, boxW_inches, boxH_inches;
        
        const boxL = parseFloat(cartonLength.value) || 0;
        const boxW = parseFloat(cartonWidth.value) || 0;
        const boxH = parseFloat(cartonHeight.value) || 0;
        
        if (unit === 'foot') {
            // Convert feet to inches
            boxL_inches = feetToInches(boxL);
            boxW_inches = feetToInches(boxW);
            boxH_inches = feetToInches(boxH);
        } else { // inches
            // Already in inches
            boxL_inches = boxL;
            boxW_inches = boxW;
            boxH_inches = boxH;
        }
        
        // Validate carton dimensions
        if (boxL_inches <= 0 || boxW_inches <= 0 || boxH_inches <= 0) {
            alert('Please fill in all carton dimensions (must be greater than zero)');
            return;
        }
        
        // Calculate (all in inches)
        const result = calculateMaxCartons(
            container.length, 
            container.width, 
            container.height,
            boxL_inches, 
            boxW_inches, 
            boxH_inches
        );
        
        // Display result
        resultValue.textContent = result.max.toLocaleString();
        resultDetails.innerHTML = formatResultDetails(result.arrangement, unit);
        resultDiv.classList.remove('hidden');
        
        // Scroll to result
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    
    // Allow Enter key to trigger calculation
    const allInputs = [cartonLength, cartonWidth, cartonHeight];
    
    allInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateBtn.click();
            }
        });
    });
});
