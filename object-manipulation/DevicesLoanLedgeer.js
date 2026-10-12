const equipmentLedger = {
    "1": { 
        type: "PC", 
        status: "CheckedOut", 
        borrower: { 
        name: "John Smith", 
        email: "john@acme.org" 
        }, 
        dueDate: "11/30/2025" },
    "2": { 
        type: "Laptop", 
        status: "CheckedIn", 
        borrower: { 
        name: "", 
        email: "" 
        }, 
        dueDate: "" },
    "3": { 
        type: "Laptop", 
        status: "CheckedOut", 
        borrower: { 
        name: "Jane Doe", 
        email: "jane@acme.org" 
        }, 
        dueDate: "10/31/2025" },
    "4": { 
        type: "iPad", 
        status: "CheckedIn", 
        borrower: 
        { 
        name: "", email: "" 
        }, 
        dueDate: "" }
};

const borrower = {
    name: "Sandy",
    email: "test@email.com"
}

function checkoutDevice(ledger, assetTag, borrower) {
    const updatedLedger = loadLedger(serializeLedger(ledger));
    

    if (!Object.hasOwn(updatedLedger, assetTag)) {
        return {
        ledger: updatedLedger,
        message: `Can not found the Asset ${assetTag}`
        }
    } else if (updatedLedger[assetTag].status === "CheckedOut") {
        return {
        ledger: updatedLedger,
        message: `${assetTag} already checked out`
        }
    } else {
        updatedLedger[assetTag].borrower = {
        name: borrower.name,
        email: borrower.email
        };
        updatedLedger[assetTag].dueDate = "";
        updatedLedger[assetTag].status = "CheckedOut";
    
        return {
        ledger: updatedLedger,
        message: `${borrower.name} Successfully checked out the Asset ${assetTag}`
        }
    }
}

function checkinDevice(ledger, assetTag) {
  const updatedLedger = loadLedger(serializeLedger(ledger));

  if (!updatedLedger.hasOwnProperty(assetTag)) {
    return {
      ledger: updatedLedger,
      message: `Can not found the Asset ${assetTag}`
    }
  } 

  updatedLedger[assetTag].borrower = { name : "", email : "" };
  updatedLedger[assetTag].dueDate = "";
  updatedLedger[assetTag].status = "CheckedIn";

  return {
    ledger: updatedLedger,
    message: `Successfully checked in the Asset ${assetTag}`
  }
}

function parseDate(dateStr) {
  const [month, day, year] = dateStr.split("/").map(Number);
  return year * 10000 + month * 100 + day;
}

function listOverdueDevices(ledger, today) {
  const assets = Object.values(ledger);
  const overdueAssets = assets.filter((asset) => asset.status === "CheckedOut" && parseDate(asset.dueDate) < parseDate(today));

  return overdueAssets.sort((a, b) => parseDate(a.dueDate) - parseDate(b.dueDate));
}

function serializeLedger(ledger) {
  return JSON.stringify(ledger);
}

function loadLedger(json) {
  return JSON.parse(json);
}