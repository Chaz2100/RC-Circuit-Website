// input variables
let capacitance; // capacitance of capacitor (not including units)
let C_unit = 0; // units for capacitor (such as micro = -6, nano = -9, etc.)
let resistance; // resistance of resistor
let R_unit = 0; // units for resistance (such as kilo = 3, mega = 6, etc.)
let voltage; // voltage of battery
let voltage_0; // voltage at time = 0s
let V_unit = 0; // units for voltage (such as milli = -3, micro = -6, etc.)
let time; // time we are calculating at
let t_unit = 0 // units for time (such as milli = -3, micro = -6, etc.)
// output variables
let V_C = 0; // capacitor voltage
let V_C_unit = 0; // capacitor voltage units (such as milli = -3, micro = -6, etc.)
let I_C = 0; // capacitor current
let I_C_unit = 0; // capacitor current units (such as milli = -3, micro = -6, etc.)

document.getElementById("calculate").addEventListener("click", Calculate);

function Calculate(){
    console.log("working");
    // first get values
    voltage = Number(document.getElementById("voltage_input").value);
    voltage_0 = Number(document.getElementById("voltage0_input").value);
    V_unit = Number(document.getElementById("V_unit_input").value);
    resistance = Number(document.getElementById("resistor_input").value);
    R_unit = Number(document.getElementById("R_unit_input").value);
    capacitance = Number(document.getElementById("capacitance_input").value);
    C_unit = Number(document.getElementById("C_unit_input").value);
    time = Number(document.getElementById("time_input").value);
    t_unit = Number(document.getElementById("t_unit_input").value);

    // make sure you are using valid inputs, otherwise exit the function
    if (capacitance <= 0 || resistance <= 0 || time <= 0){
        window.alert("Resistance, Capacitance, and time must be greater than zero");
        return;
    }

    // adjust values for units
    voltage = voltage * (10 ** V_unit); // voltage in V
    voltage_0 = voltage_0 * (10 ** V_unit); // voltage_0 in V
    resistance = resistance * (10 ** R_unit); // resistance in Ohm
    capacitance = capacitance * (10 ** C_unit); // capacitance in F
    time = time * (10 ** t_unit); // time in s

    // now calculate the capacitor voltage
    V_C = voltage + (voltage_0 - voltage) * Math.exp(-(time) / (resistance * capacitance));
    V_C_unit = getUnits(V_C); // retrieves the units

    // now calculate the capacitor current
    I_C = -((voltage_0 - voltage) * Math.exp(-(time) / (resistance * capacitance))) / resistance;
    I_C_unit = getUnits(I_C); // retrieves the units

    document.getElementById("V_C").innerHTML = V_C * (10**-V_C_unit); // * (10**-units) is so that we can represent the value as close to 1 as possible
    document.getElementById("I_C").innerHTML = I_C * (10**-I_C_unit); // * (10**-units) is so that we can represent the value as close to 1 as possible
    document.getElementById("V_U").innerHTML = getPrefix(V_C_unit) + 'V';
    document.getElementById("I_U").innerHTML = getPrefix(I_C_unit) + 'A';
}

function getUnits(value){ // finds units that result in a value > 0 or as close as possible to this scenario
    unit = 0; // default unit 10^0
    
    if (value < 0){
        value = -value; // we only care about magnitude
    }

    if(value == 1){
        return unit;
    }
    else if(value > 1){
        while(unit < 12){ // largest possible units are tera (10^12)
            value = value * (10**-3);
            if(value > 1){
                unit = unit + 3; // -3 orders of magnitude still keeps value > 1
            }
            else{
                break;
            }
        }
    }
    else{
        while(value < 1 && unit > -12){
            value = value * (10**3); // try to get value > 1 by increasing by 3 orders of magnitude
            unit = unit - 3; // -3 orders of magnitude on the units since we increased value
            if(value > 1){ // we succeeded in getting value > 1
                break;
            }
        }
    }

    return unit; // the unit to use for the value
}

function getPrefix(unit){ // gets the prefix for a value based on unit (3 gives "k" for kilo)
    prefix = ""; // default is no prefix

    switch(unit){ // determine prefix from unit
        case 0:
            break;
        case 3:
            prefix = 'k';
            break;
        case 6:
            prefix = 'M';
            break;
        case 9:
            prefix = 'G';
            break;
        case 12:
            prefix = 'T';
            break;
        case -3:
            prefix = 'm';
            break;
        case -6:
            prefix = 'u';
            break;
        case -9:
            prefix = 'n';
            break;
        case -12:
            prefix = 'p';
            break;
    }

    return prefix; // return the determined prefix
}