const DB_NAME = "EMP-DB";
const REL_NAME = "EmpData";
const TOKEN = "90934911|-31949257592712176|90959744";

let recordNumber;

// -------------------------------
//  STEP-2: INITIAL FORM STATE
// -------------------------------
function initForm() {
    $("#empForm")[0].reset();
    $("#empId").prop("disabled", false);
    $("#empName, #salary, #hra, #da, #deduction").prop("disabled", true);
    $("#saveBtn, #changeBtn, #resetBtn").prop("disabled", true);
    $("#empId").focus();
}

// -------------------------------
//  VALIDATION
// -------------------------------
function validateForm() {
    if ($("#empId").val() === "" ||
            $("#empName").val() === "" ||
            $("#salary").val() === "" ||
            $("#hra").val() === "" ||
            $("#da").val() === "" ||
            $("#deduction").val() === "") {

        alert("All fields are required!");
        return false;
    }
    return true;
}

// -------------------------------
//  FETCH EMPLOYEE DATA
// -------------------------------
function getEmpData() {
    let empId = $("#empId").val();
    if (empId === "")
        return;

    let jsonObj = {
        id: empId
    };
    let reqStr = createGET_BY_KEYRequest(TOKEN, DB_NAME, REL_NAME, JSON.stringify(jsonObj));

    jQuery.ajaxSetup({async: false});
    let res = executeCommandAtGivenBaseUrl(reqStr, "http://api.login2explore.com:5577", "/api/irl");
    jQuery.ajaxSetup({async: true});

    // -----------------------------
    // ID NOT FOUND → NEW ENTRY
    // -----------------------------
    if (res.status === 400) {
        enableFormForInsert();
    }

    // -----------------------------
    // ID FOUND → LOAD & UPDATE MODE
    // -----------------------------
    if (res.status === 200) {
//                    let record = JSON.parse(res.data).record;
//                    fillForm(record);
//                    enableFormForUpdate();

        let dataObj = JSON.parse(res.data);

        recordNumber = dataObj.rec_no;   // <-- SAVE rec_no
        fillForm(dataObj.record);

        enableFormForUpdate();
    }
}

// LOAD EXISTING DATA
function fillForm(data) {
    $("#empName").val(data.name);
    $("#salary").val(data.salary);
    $("#hra").val(data.hra);
    $("#da").val(data.da);
    $("#deduction").val(data.deduction);
}

// ENABLE FORM FOR NEW DATA
function enableFormForInsert() {
    $("#empName, #salary, #hra, #da, #deduction").prop("disabled", false);
    $("#saveBtn, #resetBtn").prop("disabled", false);
    $("#changeBtn").prop("disabled", true);
    $("#empName").focus();
}

// ENABLE FORM FOR EXISTING DATA UPDATE
function enableFormForUpdate() {
    $("#empId").prop("disabled", true);
    $("#empName, #salary, #hra, #da, #deduction").prop("disabled", false);
    $("#changeBtn, #resetBtn").prop("disabled", true).prop("disabled", false);
    $("#saveBtn").prop("disabled", true);
    $("#empName").focus();
}

// -------------------------------
//  SAVE NEW DATA
// -------------------------------
function saveData() {
    if (!validateForm())
        return;

    let jsonStr = JSON.stringify({
        id: $("#empId").val(),
        name: $("#empName").val(),
        salary: $("#salary").val(),
        hra: $("#hra").val(),
        da: $("#da").val(),
        deduction: $("#deduction").val()
    });

    let reqStr = createPUTRequest(TOKEN, jsonStr, DB_NAME, REL_NAME);

    jQuery.ajaxSetup({async: false});
    let res = executeCommandAtGivenBaseUrl(reqStr, "http://api.login2explore.com:5577", "/api/iml");
    jQuery.ajaxSetup({async: true});

    alert("Data Saved Successfully!");
    initForm();
}

// -------------------------------
//  UPDATE EXISTING DATA
// -------------------------------
//            function changeData() {
//                if (!validateForm())
//                    return;
//
//                let jsonStr = JSON.stringify({
//                    id: $("#empId").val(),
//                    name: $("#empName").val(),
//                    salary: $("#salary").val(),
//                    hra: $("#hra").val(),
//                    da: $("#da").val(),
//                    deduction: $("#deduction").val()
//                });
//
//                let reqStr = createUPDATERecordRequest(TOKEN, jsonStr, DB_NAME, REL_NAME);
//
//                jQuery.ajaxSetup({async: false});
//                let res = executeCommandAtGivenBaseUrl(reqStr, "http://api.login2explore.com:5577", "/api/iml");
//                jQuery.ajaxSetup({async: true});
//
//                alert("Record Updated!");
//                initForm();
//            }

function changeData() {
    if (!validateForm())
        return;

    let jsonStr = JSON.stringify({
        id: $("#empId").val(),
        name: $("#empName").val(),
        salary: $("#salary").val(),
        hra: $("#hra").val(),
        da: $("#da").val(),
        deduction: $("#deduction").val()
    });

    let reqStr = createUPDATERecordRequest(
            TOKEN,
            jsonStr,
            DB_NAME,
            REL_NAME,
            recordNumber   // <-- SEND rec_no HERE
            );

    jQuery.ajaxSetup({async: false});
    let res = executeCommandAtGivenBaseUrl(
            reqStr,
            "http://api.login2explore.com:5577",
            "/api/iml"
            );
    jQuery.ajaxSetup({async: true});

    alert("Record Updated!");
    initForm();
}

// -------------------------------
//  RESET FORM
// -------------------------------
function resetForm() {
    initForm();
}

