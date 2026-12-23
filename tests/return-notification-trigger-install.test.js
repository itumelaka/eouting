const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../gas/Code.gs"), "utf8").replace(/\r\n/g, "\n");

test("pemasang mengekalkan tepat satu trigger scanner dan tidak menyentuh trigger lain", () => {
  const body = source.match(/function installReturnNotificationTrigger\(\) \{[\s\S]*?\n\}/)[0];
  const trigger = (name) => ({ name, getHandlerFunction() { return name; } });
  let triggers = [trigger("scanReturnOperationalNotifications_"), trigger("sekatanDailyCheck"), trigger("liLuarMidnightCheck")];
  let minutes = 0;
  const context = {
    ScriptApp: {
      getProjectTriggers: () => triggers.slice(),
      deleteTrigger: (item) => { triggers = triggers.filter((entry) => entry !== item); },
      newTrigger: (name) => ({ timeBased: () => ({ everyMinutes: (value) => ({ create: () => { minutes = value; triggers.push(trigger(name)); } }) }) })
    }
  };
  vm.createContext(context);
  vm.runInContext(body, context);
  vm.runInContext("installReturnNotificationTrigger(); installReturnNotificationTrigger();", context);
  assert.equal(minutes, 5);
  assert.deepEqual(triggers.map((item) => item.name).sort(), ["liLuarMidnightCheck", "scanReturnOperationalNotifications_", "sekatanDailyCheck"]);
});

test("pemasang tidak boleh dipanggil melalui web app", () => {
  assert.equal(source.split("installReturnNotificationTrigger").length - 1, 1);
});
