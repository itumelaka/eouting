const SPREADSHEET_ID = "1QQ0WKstUTVib6rlMC6TT-mQDAvcSdUGIV2d69no60Pg";

const SHEETS = {
  students: "STUDENTS",
  wardens: "WARDENS",
  guards: "GUARDS",
  requests: "OUTING_REQUESTS",
  audit: "AUDIT_LOG",
  outingTypes: "OUTING_TYPES",
  adminUsers: "ADMIN_USERS",
  studentGroups: "STUDENT_GROUPS",
  liInstitutions: "LI_INSTITUTIONS"
};

const OUTING_CONFIG_V2_PROPERTY = "OUTING_CONFIG_V2_ENABLED";
const NO_GUARD_DEPARTURE_PROPERTY = "NO_GUARD_DEPARTURE_ENABLED";
const STUDENT_GROUP_CONFIG_PROPERTY = "STUDENT_GROUP_CONFIG_ENABLED";
const EOUTING_APP_URL = "https://itumelaka.github.io/eouting/";

const ANNOUNCEMENT_BANNER_PROPERTIES = {
  text: "ANNOUNCEMENT_BANNER_TEXT",
  active: "ANNOUNCEMENT_BANNER_ACTIVE",
  important: "ANNOUNCEMENT_BANNER_IMPORTANT",
  updatedAt: "ANNOUNCEMENT_BANNER_UPDATED_AT",
  updatedBy: "ANNOUNCEMENT_BANNER_UPDATED_BY"
};
const ANNOUNCEMENT_BANNER_MAX_LENGTH = 500;

const HEADERS = {
  STUDENTS: ["student_id", "no_matrik", "nama", "email", "no_tel", "kelas", "jantina", "status", "catatan", "photo_file_id", "photo_updated_at"],
  WARDENS: ["warden_id", "nama_warden", "email", "no_tel", "pin", "status", "catatan"],
  GUARDS: ["guard_id", "nama_guard", "email", "no_tel", "pin", "status", "catatan"],
  OUTING_REQUESTS: [
    "request_id",
    "tarikh",
    "hari",
    "jenis_permohonan",
    "student_id",
    "no_matrik",
    "nama",
    "student_email",
    "kelas",
    "tujuan",
    "lokasi",
    "jenis_kenderaan",
    "butiran_kenderaan",
    "sebab_kecemasan",
    "telefon_waris",
    "hubungan_waris",
    "catatan_kecemasan",
    "masa_mohon",
    "status",
    "warden_approve_by",
    "masa_approve",
    "masa_keluar",
    "guard_keluar_by",
    "masa_masuk",
    "guard_masuk_by",
    "lewat",
    "selfie_whatsapp",
    "catatan",
    "tarikh_balik",
    "hari_balik",
    "masa_balik_dijangka",
    "selfie_status",
    "selfie_file_id",
    "selfie_url",
    "masa_selfie",
    "selfie_telegram_message_id",
    "sebab_batal_pelajar",
    "masa_batal_pelajar",
    "dibatalkan_oleh",
    "masa_keluar_dirancang",
    "sebab_tutup_admin",
    "masa_tutup_admin",
    "ditutup_oleh",
    "lokasi_lat",
    "lokasi_lng",
    "permintaan_khas",
    "kenderaan_masuk",
    "permintaan_status"
  ],
  AUDIT_LOG: ["timestamp", "action", "request_id", "user_role", "user_name", "details", "entity_type", "entity_id"],
  OUTING_TYPES: [
    "type_code",
    "display_name",
    "description",
    "active",
    "sort_order",
    "allowed_days",
    "application_open_time",
    "application_close_time",
    "fixed_return_time",
    "same_day_only",
    "require_leave_date",
    "require_return_date",
    "require_return_time",
    "require_guardian_phone",
    "require_guardian_relation",
    "require_emergency_reason",
    "require_purpose",
    "require_location",
    "require_vehicle",
    "require_warden_approval",
    "require_selfie",
    "config_version",
    "created_at",
    "created_by",
    "updated_at",
    "updated_by",
    "departure_allowed_days",
    "earliest_departure_time",
    "application_open_date",
    "application_close_date",
    "require_departure_time"
  ],
  ADMIN_USERS: [
    "admin_id",
    "nama_admin",
    "pin",
    "status",
    "catatan",
    "created_at",
    "updated_at"
  ],
  STUDENT_GROUPS: [
    "group_code",
    "display_name",
    "institution_required",
    "active",
    "sort_order",
    "config_version",
    "created_at",
    "created_by",
    "updated_at",
    "updated_by"
  ],
  LI_INSTITUTIONS: [
    "institution_code",
    "display_name",
    "active",
    "sort_order",
    "config_version",
    "created_at",
    "created_by",
    "updated_at",
    "updated_by"
  ]
};

const STUDENT_HEADERS_V240 = HEADERS.STUDENTS.concat(["institution_code"]);

const STATUS = {
  pending: "MENUNGGU_KELULUSAN",
  approved: "DILULUSKAN_WARDEN",
  rejected: "DITOLAK_WARDEN",
  out: "KELUAR",
  done: "SELESAI",
  studentCancelled: "DIBATALKAN_PELAJAR",
  adminClosed: "DITUTUP_ADMIN"
};

const DEPARTURE_CONFIRMATION_AUDIT = {
  requested: "DEPARTURE_CONFIRMATION_REQUESTED",
  wardenCheckout: "WARDEN_REMOTE_CHECKOUT"
};

const REQUEST_TYPE = {
  normal: "OUTING_BIASA",
  weekend: "OUTING_HUJUNG_MINGGU",
  emergency: "KECEMASAN",
  overnight: "PULANG_BERMALAM",
  semester: "CUTI_SEMESTER"
};

const OPERATIONAL_URGENCY = {
  thresholdsMs: {
    dueSoon: 30 * 60 * 1000,
    critical: 30 * 60 * 1000,
    actionRequired: 60 * 60 * 1000
  },
  severityRank: {
    NORMAL: 0,
    DUE_SOON: 1,
    LATE: 2,
    CRITICAL: 3,
    ACTION_REQUIRED: 4
  }
};

const RETURN_OPERATIONAL_NOTIFICATIONS = {
  maxMessageLength: 3500,
  maxRecordsPerBatch: 40,
  stages: [
    { state: "DUE_SOON", auditEvent: "RETURN_REMINDER_SENT" },
    { state: "CRITICAL", auditEvent: "RETURN_CRITICAL_SENT" },
    { state: "ACTION_REQUIRED", auditEvent: "RETURN_ACTION_REQUIRED_SENT" }
  ]
};

const SPECIAL_REQUEST_STATUS = {
  pending: "MENUNGGU",
  approved: "DIBENARKAN",
  denied: "TIDAK_DIBENARKAN"
};

const OUTING_TYPE_BOOLEAN_FIELDS = [
  "active",
  "same_day_only",
  "require_leave_date",
  "require_return_date",
  "require_return_time",
  "require_guardian_phone",
  "require_guardian_relation",
  "require_emergency_reason",
  "require_purpose",
  "require_location",
  "require_vehicle",
  "require_warden_approval",
  "require_selfie"
];

const OUTING_TYPE_TIME_FIELDS = [
  "application_open_time",
  "application_close_time",
  "earliest_departure_time",
  "fixed_return_time"
];

const OUTING_TYPE_DATE_FIELDS = [
  "application_open_date",
  "application_close_date"
];

const SHEET_TIME_ONLY_FIELDS = OUTING_TYPE_TIME_FIELDS.concat(["masa_balik_dijangka", "masa_keluar_dirancang"]);

// 14 Dis 2026: pin lokasi peta wajib untuk jenis LI tidak tinggal asrama ITU.
const LOCATION_PIN_TYPE_CODES = ["LI_KELUAR_ASRAMA"];

function normalizeLocationPinV248_(submission, typeCode) {
  const required = LOCATION_PIN_TYPE_CODES.indexOf(String(typeCode || "").trim().toUpperCase()) !== -1;
  if (!required) {
    submission.lokasi_lat = "";
    submission.lokasi_lng = "";
    return submission;
  }
  const latText = String(submission.lokasi_lat === undefined || submission.lokasi_lat === null ? "" : submission.lokasi_lat).trim();
  const lngText = String(submission.lokasi_lng === undefined || submission.lokasi_lng === null ? "" : submission.lokasi_lng).trim();
  if (!latText || !lngText) {
    throw new Error("Pin lokasi di peta diperlukan.");
  }
  const lat = Number(latText);
  const lng = Number(lngText);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    throw new Error("Pin lokasi tidak sah.");
  }
  submission.lokasi_lat = lat.toFixed(6);
  submission.lokasi_lng = lng.toFixed(6);
  return submission;
}

function locationPinMapsUrlV248_(record) {
  const lat = Number(record && record.lokasi_lat);
  const lng = Number(record && record.lokasi_lng);
  if (!String(record && record.lokasi_lat || "").trim() || !Number.isFinite(lat) || !Number.isFinite(lng)) return "";
  return "https://www.google.com/maps/search/?api=1&query=" + lat.toFixed(6) + "," + lng.toFixed(6);
}

// 14 Dis 2026: kolum ini ditambah automatik bila Admin simpan tetapan; readiness tidak gagal jika belum wujud.
const OPTIONAL_OUTING_TYPE_HEADERS = ["require_departure_time"];

const PUBLIC_OUTING_TYPE_FIELDS = [
  "type_code",
  "display_name",
  "description",
  "sort_order",
  "allowed_days",
  "application_open_date",
  "application_close_date",
  "application_open_time",
  "application_close_time",
  "departure_allowed_days",
  "earliest_departure_time",
  "fixed_return_time",
  "same_day_only",
  "require_leave_date",
  "require_return_date",
  "require_return_time",
  "require_departure_time",
  "require_guardian_phone",
  "require_guardian_relation",
  "require_emergency_reason",
  "require_purpose",
  "require_location",
  "require_vehicle",
  "require_warden_approval",
  "require_selfie",
  "special_request_enabled"
];

const SCRIPT_CACHE = {
  keys: {
    students: "eouting:v1:directory:students",
    wardens: "eouting:v1:directory:wardens",
    guards: "eouting:v1:directory:guards",
    outingTypesConfig: "eouting:v1:outing-types:config-v2",
    outingTypesLegacy: "eouting:v1:outing-types:legacy",
    adminStudentGroupsV240: "eouting:v1:student-groups:admin-v240",
    adminLiInstitutionsV240: "eouting:v1:li-institutions:admin-v240",
    studentLoginDirectoryV240: "eouting:v1:student-login-directory-v240",
    profilePhotoIndicators: "eouting:v1:profile-photo-indicators",
    operationalTodayRecords: "eouting:v1:operational:today-records",
    currentHostelPresence: "eouting:v1:operational:current-hostel-presence"
  },
  ttl: {
    students: 600,
    wardens: 900,
    guards: 900,
    outingTypes: 600,
    profilePhotoIndicators: 600,
    operationalTodayRecords: 20,
    currentHostelPresence: 20
  }
};

function getScriptCacheGenerationProperty_(name) {
  if (!SCRIPT_CACHE.keys[name]) throw new Error("Cache key tidak dikenali.");
  return "EOUTING_CACHE_GENERATION_" + String(name).toUpperCase();
}

function readScriptCacheGeneration_(name) {
  try {
    const stored = PropertiesService.getScriptProperties().getProperty(getScriptCacheGenerationProperty_(name));
    return String(stored || "0").replace(/[^a-zA-Z0-9_-]/g, "_");
  } catch (error) {
    return null;
  }
}

function getScriptCacheKey_(name, generation) {
  const key = SCRIPT_CACHE.keys[name];
  if (!key) throw new Error("Cache key tidak dikenali.");
  const resolvedGeneration = generation === undefined ? readScriptCacheGeneration_(name) : generation;
  if (resolvedGeneration === null) throw new Error("Cache generation tidak tersedia.");
  return key + ":" + String(resolvedGeneration);
}

function readScriptCacheJson_(name, generation, validator) {
  try {
    const raw = CacheService.getScriptCache().get(getScriptCacheKey_(name, generation));
    if (raw === null || raw === undefined || raw === "") return null;
    const parsed = JSON.parse(raw);
    return validator(parsed) ? parsed : null;
  } catch (error) {
    return null;
  }
}

function writeScriptCacheJson_(name, generation, value, ttlSeconds) {
  try {
    CacheService.getScriptCache().put(getScriptCacheKey_(name, generation), JSON.stringify(value), ttlSeconds);
  } catch (error) {
    // CacheService is an optimization only. The Sheet-backed result remains valid.
  }
}

function removeScriptCache_(name) {
  const previousGeneration = readScriptCacheGeneration_(name);
  let generationAdvanced = false;
  try {
    const nextGeneration = Utilities.getUuid();
    PropertiesService.getScriptProperties().setProperty(getScriptCacheGenerationProperty_(name), nextGeneration);
    generationAdvanced = true;
  } catch (generationError) {
    // Fall through to removal/tombstoning of the last known generation.
  }
  if (previousGeneration === null) return;
  try {
    CacheService.getScriptCache().remove(getScriptCacheKey_(name, previousGeneration));
  } catch (removeError) {
    if (!generationAdvanced) {
      try {
        CacheService.getScriptCache().put(getScriptCacheKey_(name, previousGeneration), "null", 1);
      } catch (tombstoneError) {
        // Cache reads also fail open to Sheets while CacheService is unavailable.
      }
    }
  }
}

function getCachedOrLoad_(name, ttlSeconds, validator, loader) {
  const generation = readScriptCacheGeneration_(name);
  if (generation === null) return loader();
  const cached = readScriptCacheJson_(name, generation, validator);
  if (cached !== null) return cached;
  const value = loader();
  writeScriptCacheJson_(name, generation, value, ttlSeconds);
  return value;
}

function isCachedObject_(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function hasOnlyCachedFields_(value, allowedFields, requiredFields) {
  if (!isCachedObject_(value)) return false;
  const keys = Object.keys(value);
  if (keys.some((key) => allowedFields.indexOf(key) === -1)) return false;
  return (requiredFields || []).every((key) => Object.prototype.hasOwnProperty.call(value, key));
}

function isCachedStudentDirectory_(value) {
  const fields = ["student_id", "nama", "kelas"];
  return Array.isArray(value) && value.every((row) => hasOnlyCachedFields_(row, fields, fields));
}

function isCachedStudentLoginDirectoryV240_(value) {
  if (!isCachedObject_(value) || ["legacy", "dynamic"].indexOf(value.mode) === -1 || !Array.isArray(value.groups)) {
    return false;
  }
  if (Object.keys(value).some((key) => ["mode", "groups", "fallback"].indexOf(key) === -1)) return false;
  return value.groups.every((group) => (
    hasOnlyCachedFields_(group, ["key", "label", "students"], ["key", "label", "students"]) &&
    typeof group.key === "string" && typeof group.label === "string" && Array.isArray(group.students) &&
    group.students.every((student) => (
      hasOnlyCachedFields_(student, ["student_id", "nama"], ["student_id", "nama"])
    ))
  ));
}

function isCachedWardenDirectory_(value) {
  const fields = ["warden_id", "nama_warden", "staffRole", "status"];
  return Array.isArray(value) && value.every((row) => hasOnlyCachedFields_(row, fields, fields));
}

function isCachedGuardDirectory_(value) {
  return Array.isArray(value) && value.every((row) => hasOnlyCachedFields_(row, ["nama_guard"], ["nama_guard"]));
}

function isCachedPublicOutingTypes_(value) {
  return Array.isArray(value) && value.every((row) => (
    hasOnlyCachedFields_(row, PUBLIC_OUTING_TYPE_FIELDS, PUBLIC_OUTING_TYPE_FIELDS)
  ));
}

function isCachedProfilePhotoIndicators_(value) {
  if (!isCachedObject_(value)) return false;
  const fields = ["has_profile_photo", "photo_updated_at"];
  return Object.keys(value).every((studentId) => (
    hasOnlyCachedFields_(value[studentId], fields, fields) &&
    typeof value[studentId].has_profile_photo === "boolean"
  ));
}

function isCachedOperationalRows_(value) {
  const requiredFields = ["request_id", "student_id", "jenis_permohonan", "tarikh", "status"];
  return Array.isArray(value) && value.every((row) => (
    hasOnlyCachedFields_(row, HEADERS.OUTING_REQUESTS, requiredFields)
  ));
}

function invalidateStudentDirectoryCache_() {
  removeScriptCache_("students");
  invalidateStudentLoginDirectoryCacheV240_();
}

function isCachedCurrentHostelPresence_(value) {
  if (!hasOnlyCachedFields_(
    value,
    ["generated_at", "total_active_students", "total_out_now", "total_in_hostel", "groups"],
    ["generated_at", "total_active_students", "total_out_now", "total_in_hostel", "groups"]
  ) || !Array.isArray(value.groups)) {
    return false;
  }
  return value.groups.every(function (group) {
    return hasOnlyCachedFields_(group, ["key", "label", "count", "students"], ["key", "label", "count", "students"]) &&
      Array.isArray(group.students) &&
      group.students.every(function (student) {
        return hasOnlyCachedFields_(student, ["nama"], ["nama"]);
      });
  });
}

function invalidateCurrentHostelPresenceCache_() {
  removeScriptCache_("currentHostelPresence");
}

function invalidateStudentGroupConfigCacheV240_() {
  removeScriptCache_("adminStudentGroupsV240");
  removeScriptCache_("adminLiInstitutionsV240");
  invalidateStudentLoginDirectoryCacheV240_();
}

function invalidateStudentLoginDirectoryCacheV240_() {
  removeScriptCache_("studentLoginDirectoryV240");
  invalidateCurrentHostelPresenceCache_();
}

function invalidateStaffDirectoryCache_(role) {
  const normalizedRole = String(role || "").trim().toUpperCase();
  if (normalizedRole === "WARDEN") removeScriptCache_("wardens");
  if (normalizedRole === "GUARD") removeScriptCache_("guards");
}

function invalidatePublicOutingTypesCache_() {
  removeScriptCache_("outingTypesConfig");
  removeScriptCache_("outingTypesLegacy");
}

function invalidateProfilePhotoIndicatorCache_() {
  removeScriptCache_("profilePhotoIndicators");
}

function invalidateOperationalRecordsCache_() {
  removeScriptCache_("operationalTodayRecords");
  invalidateCurrentHostelPresenceCache_();
}

function doGet(e) {
  try {
    const action = e && e.parameter ? e.parameter.action : "";

    if (action === "health") {
      return jsonResponse({
        status: "ok",
        service: "eOuting ITU API",
        timestamp: now_()
      });
    }

    if (action === "getStudents") return jsonResponse(getStudents());
    if (action === "getStudentLoginDirectory") return jsonResponse(getStudentLoginDirectory());
    if (action === "getWardens") return jsonResponse(getWardens());
    if (action === "getGuards") return jsonResponse(getGuards());
    if (action === "getTodayRecords") return jsonResponse(getTodayRecords());
    if (action === "getCurrentHostelSummary") return jsonResponse(getCurrentHostelSummary());
    if (action === "getOutingStats") return jsonResponse(getOutingStats(e.parameter || {}));
    if (action === "getOutingTypes") return jsonResponse(getOutingTypes());
    if (action === "getHukumanTicker") return jsonResponse(getHukumanTicker());

    return errorResponse("Unknown action.");
  } catch (error) {
    return errorResponse(error.message || "Server error.");
  }
}

function doPost(e) {
  try {
    const body = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const payload = JSON.parse(body);
    const action = payload.action;

    if (action === "getTrustedProfilePhotos") return getTrustedProfilePhotos_(payload);
    if (action === "uploadTrustedProfilePhoto") return uploadTrustedProfilePhoto_(payload);
    if (action === "removeTrustedProfilePhoto") return removeTrustedProfilePhoto_(payload);
    if (action === "cleanupTrustedPreviousProfilePhoto") return cleanupTrustedPreviousProfilePhoto_(payload);
    if (action === "probeTrustedPhotoOperation") return probeTrustedPhotoOperation_(payload);
    if (action === "loginStudent") return jsonResponse(loginStudent(payload));
    if (action === "loginWarden") return jsonResponse(loginWarden(payload));
    if (action === "loginGuard") return jsonResponse(loginGuard(payload));
    if (action === "loginAdmin") return jsonResponse(loginAdmin(payload));
    if (action === "getTodayRecords") return jsonResponse(getOperationalTodayRecords(payload));
    if (action === "getCurrentHostelRoster") return jsonResponse(getCurrentHostelRoster(payload));
    if (action === "getGuardianContact") return jsonResponse(getGuardianContact(payload));
    if (action === "getStudentAnnualSummary") return jsonResponse(getStudentAnnualSummary(payload));
    if (action === "getAdminStudentMovementTrace") return jsonResponse(getAdminStudentMovementTrace(payload));
    if (action === "getAdminIndividualStats") return jsonResponse(getAdminIndividualStats(payload));
    if (action === "getAdminMonitoring") return jsonResponse(getAdminMonitoring(payload));
    if (action === "searchAdminMasterRecords") return jsonResponse(searchAdminMasterRecords(payload));
    if (action === "getAdminStaff") return jsonResponse(getAdminStaff(payload));
    if (action === "createStaff") return jsonResponse(createStaff(payload));
    if (action === "updateStaff") return jsonResponse(updateStaff(payload));
    if (action === "toggleStaffStatus") return jsonResponse(toggleStaffStatus(payload));
    if (action === "getAdminOutingTypes") return jsonResponse(getAdminOutingTypes(payload));
    if (action === "getAnnouncementBannerAdmin") return jsonResponse(getAnnouncementBannerAdmin(payload));
    if (action === "updateAnnouncementBanner") return jsonResponse(updateAnnouncementBanner(payload));
    if (action === "getNoGuardDepartureConfig") return jsonResponse(getNoGuardDepartureConfig(payload));
    if (action === "updateNoGuardDepartureConfig") return jsonResponse(updateNoGuardDepartureConfig(payload));
    if (action === "getAnnouncementBanner") return jsonResponse(getAnnouncementBanner(payload));
    if (action === "getOutingConfigReadiness") return jsonResponse(getOutingConfigReadiness(payload));
    if (action === "getStudentGroupConfigReadiness") return jsonResponse(getStudentGroupConfigReadiness(payload));
    if (action === "setStudentGroupConfigEnabled") return jsonResponse(setStudentGroupConfigEnabled(payload));
    if (action === "runStudentInstitutionMigration") return jsonResponse(runStudentInstitutionMigration(payload));
    if (action === "getAdminStudentGroups") return jsonResponse(getAdminStudentGroups(payload));
    if (action === "createStudentGroup") return jsonResponse(createStudentGroup(payload));
    if (action === "updateStudentGroup") return jsonResponse(updateStudentGroup(payload));
    if (action === "toggleStudentGroupStatus") return jsonResponse(toggleStudentGroupStatus(payload));
    if (action === "getAdminLiInstitutions") return jsonResponse(getAdminLiInstitutions(payload));
    if (action === "createLiInstitution") return jsonResponse(createLiInstitution(payload));
    if (action === "updateLiInstitution") return jsonResponse(updateLiInstitution(payload));
    if (action === "toggleLiInstitutionStatus") return jsonResponse(toggleLiInstitutionStatus(payload));
    if (action === "createOutingType") return jsonResponse(createOutingType(payload));
    if (action === "updateOutingType") return jsonResponse(updateOutingType(payload));
    if (action === "toggleOutingType") return jsonResponse(toggleOutingType(payload));
    if (action === "getAdminStudents") return jsonResponse(getAdminStudents(payload));
    if (action === "getStudentProfilePhotos") return jsonResponse(getStudentProfilePhotos(payload));
    if (action === "submitStudentProfilePhoto") return jsonResponse(submitStudentProfilePhoto(payload));
    if (action === "removeStudentProfilePhoto") return jsonResponse(removeStudentProfilePhoto(payload));
    if (action === "createStudent") return jsonResponse(createStudent(payload));
    if (action === "updateStudent") return jsonResponse(updateStudent(payload));
    if (action === "toggleStudentStatus") return jsonResponse(toggleStudentStatus(payload));
    if (action === "closeRequestByAdmin") return jsonResponse(closeRequestByAdmin(payload));
    if (action === "submitRequest") return jsonResponse(submitRequest(payload));
    if (action === "cancelStudentRequest") return jsonResponse(cancelStudentRequest(payload));
    if (action === "updateRideHailingPlate") return jsonResponse(updateRideHailingPlate(payload));
    if (action === "requestDepartureConfirmation") return jsonResponse(requestDepartureConfirmation(payload));
    if (action === "approveRequest") return jsonResponse(approveRequest(payload));
    if (action === "rejectRequest") return jsonResponse(rejectRequest(payload));
    if (action === "confirmWardenRemoteCheckout") return jsonResponse(confirmWardenRemoteCheckout(payload));
    if (action === "confirmOut") return jsonResponse(confirmOut(payload));
    if (action === "confirmIn") return jsonResponse(confirmIn(payload));
    if (action === "submitReturnSelfie") return jsonResponse(submitReturnSelfie(payload));
    if (action === "mirrorOutingRequestFromD1") return jsonResponse(mirrorOutingRequestFromD1(payload));
    if (action === "getLiLuarStatus") return jsonResponse(getLiLuarStatus(payload));
    if (action === "liLuarCheckOut") return jsonResponse(liLuarCheckOut(payload));
    if (action === "liLuarArrive") return jsonResponse(liLuarArrive(payload));
    if (action === "liLuarCheckIn") return jsonResponse(liLuarCheckIn(payload));
    if (action === "getLiLuarMonitoring") return jsonResponse(getLiLuarMonitoring(payload));
    if (action === "closeLiLuarByWarden") return jsonResponse(closeLiLuarByWarden(payload));
    if (action === "getLiLuarAdminStudents") return jsonResponse(getLiLuarAdminStudents(payload));
    if (action === "setLiLuarStudent") return jsonResponse(setLiLuarStudent(payload));
    if (action === "getSekatanAdmin") return jsonResponse(getSekatanAdmin(payload));
    if (action === "createSekatan") return jsonResponse(createSekatan(payload));
    if (action === "endSekatan") return jsonResponse(endSekatan(payload));
    if (action === "getSekatanStatus") return jsonResponse(getSekatanStatus(payload));
    if (action === "getHukumanSlotStatus") return jsonResponse(getHukumanSlotStatus(payload));
    if (action === "hukumanStudentAction") return jsonResponse(hukumanStudentAction(payload));
    if (action === "getHukumanPengumuman") return jsonResponse(getHukumanPengumuman(payload));
    if (action === "getHukumanDashboard") return jsonResponse(getHukumanDashboard(payload));
    if (action === "createHukumanSlot") return jsonResponse(createHukumanSlot(payload));
    if (action === "updateHukumanSlot") return jsonResponse(updateHukumanSlot(payload));
    if (action === "exportAdminRecords") return jsonResponse(exportAdminRecords(payload));
    if (action === "getAdminLateReport") return jsonResponse(getAdminLateReport(payload));
    if (action === "getLiLuarReport") return jsonResponse(getLiLuarReport(payload));
    return errorResponse("Unknown action.");
  } catch (error) {
    return errorResponse(error.message || "Server error.");
  }
}

function setupDatabase() {
  Object.keys(HEADERS).forEach((sheetName) => {
    const sheet = getSheet_(sheetName);
    ensureHeaders_(sheet, HEADERS[sheetName]);
    try {
      sheet.setFrozenRows(1);
    } catch (error) {
      // Freezing is a UI convenience only; setup should continue if it fails.
    }
  });

  return {
    ok: true,
    sheets: Object.keys(HEADERS)
  };
}

function setupAdminOutingConfigV200() {
  const outingTypesSheet = getSheet_(SHEETS.outingTypes);
  const adminUsersSheet = getSheet_(SHEETS.adminUsers);
  const auditSheet = getSheet_(SHEETS.audit);

  const shouldBackfillDepartureDays = !sheetHasHeader_(outingTypesSheet, "departure_allowed_days");
  ensureHeaders_(outingTypesSheet, HEADERS.OUTING_TYPES);
  ensureHeaders_(adminUsersSheet, HEADERS.ADMIN_USERS);
  ensureHeaders_(auditSheet, HEADERS.AUDIT_LOG);

  [outingTypesSheet, adminUsersSheet, auditSheet].forEach((sheet) => {
    try {
      sheet.setFrozenRows(1);
    } catch (error) {
      // Freezing is a UI convenience only; migration must remain idempotent.
    }
  });

  const properties = PropertiesService.getScriptProperties();
  if (properties.getProperty(OUTING_CONFIG_V2_PROPERTY) === null) {
    properties.setProperty(OUTING_CONFIG_V2_PROPERTY, "false");
  }

  const existingTypeCodes = {};
  getRowsAsObjects_(outingTypesSheet).forEach((row) => {
    const typeCode = normalizeText_(row.type_code);
    if (typeCode) {
      existingTypeCodes[typeCode] = true;
    }
  });

  const migrationTime = now_();
  const createdBy = "SYSTEM_MIGRATION_V2.0";
  const seedTypes = getDefaultOutingTypeSeedsV200_(migrationTime, createdBy);
  const createdTypeCodes = [];

  seedTypes.forEach((seed) => {
    const normalizedTypeCode = normalizeText_(seed.type_code);
    if (existingTypeCodes[normalizedTypeCode]) {
      return;
    }

    appendObjectRow_(outingTypesSheet, HEADERS.OUTING_TYPES, seed);
    existingTypeCodes[normalizedTypeCode] = true;
    createdTypeCodes.push(seed.type_code);
  });

  if (shouldBackfillDepartureDays) {
    backfillOutingDepartureDefaultsV220_(outingTypesSheet);
  }

  return {
    ok: true,
    sheets: [SHEETS.outingTypes, SHEETS.adminUsers, SHEETS.audit],
    created_type_codes: createdTypeCodes,
    total_seed_types: seedTypes.length,
    outing_config_v2_enabled: isOutingConfigV2Enabled_()
  };
}

function getDefaultOutingTypeSeedsV200_(timestamp, createdBy) {
  const allDays = "AHAD,ISNIN,SELASA,RABU,KHAMIS,JUMAAT,SABTU";
  const common = {
    active: true,
    application_open_date: "",
    application_close_date: "",
    application_close_time: "",
    departure_allowed_days: "",
    earliest_departure_time: "",
    require_purpose: true,
    require_location: true,
    require_vehicle: true,
    require_warden_approval: true,
    require_selfie: true,
    config_version: 1,
    created_at: timestamp,
    created_by: createdBy,
    updated_at: timestamp,
    updated_by: createdBy
  };

  return [
    {
      ...common,
      type_code: REQUEST_TYPE.normal,
      display_name: "Outing Biasa",
      description: "Outing harian pada Selasa atau Rabu selepas 5:00 petang.",
      sort_order: 1,
      allowed_days: "SELASA,RABU",
      application_open_time: "17:00",
      fixed_return_time: "22:00",
      same_day_only: true,
      require_leave_date: false,
      require_return_date: false,
      require_return_time: false,
      require_departure_time: false,
      require_guardian_phone: false,
      require_guardian_relation: false,
      require_emergency_reason: false
    },
    {
      ...common,
      type_code: REQUEST_TYPE.weekend,
      display_name: "Outing Sabtu / Ahad",
      description: "Outing hujung minggu yang mesti keluar dan pulang pada hari yang sama.",
      sort_order: 2,
      allowed_days: "SABTU,AHAD",
      application_open_time: "",
      fixed_return_time: "22:00",
      same_day_only: true,
      require_leave_date: true,
      require_return_date: true,
      require_return_time: true,
      require_guardian_phone: false,
      require_guardian_relation: false,
      require_emergency_reason: false
    },
    {
      ...common,
      type_code: REQUEST_TYPE.emergency,
      display_name: "Kecemasan",
      description: "Permohonan kecemasan dengan sebab kecemasan wajib diisi.",
      sort_order: 3,
      allowed_days: allDays,
      application_open_time: "",
      fixed_return_time: "22:00",
      same_day_only: true,
      require_leave_date: false,
      require_return_date: false,
      require_return_time: false,
      require_departure_time: false,
      require_guardian_phone: false,
      require_guardian_relation: false,
      require_emergency_reason: true
    },
    {
      ...common,
      type_code: REQUEST_TYPE.overnight,
      display_name: "Pulang Bermalam",
      description: "Pulang bermalam dengan tarikh, masa pulang dan maklumat waris.",
      sort_order: 4,
      allowed_days: allDays,
      application_open_time: "",
      departure_allowed_days: "JUMAAT",
      fixed_return_time: "",
      same_day_only: false,
      require_leave_date: false,
      require_return_date: true,
      require_return_time: true,
      require_guardian_phone: true,
      require_guardian_relation: true,
      require_emergency_reason: false
    },
    {
      ...common,
      type_code: REQUEST_TYPE.semester,
      display_name: "Cuti Semester",
      description: "Cuti semester dengan tarikh dan masa pulang serta maklumat waris.",
      sort_order: 5,
      allowed_days: allDays,
      application_open_time: "",
      fixed_return_time: "",
      same_day_only: false,
      require_leave_date: false,
      require_return_date: true,
      require_return_time: true,
      require_guardian_phone: true,
      require_guardian_relation: true,
      require_emergency_reason: false
    }
  ];
}

function sheetHasHeader_(sheet, headerName) {
  if (!sheet || sheet.getLastRow() === 0) return false;
  const headers = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1))
    .getValues()[0]
    .map((header) => String(header).trim());
  return headers.indexOf(headerName) !== -1;
}

function backfillOutingDepartureDefaultsV220_(sheet) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return 0;
  const headers = values[0].map((header) => String(header).trim());
  const typeCodeIndex = headers.indexOf("type_code");
  const departureDaysIndex = headers.indexOf("departure_allowed_days");
  if (typeCodeIndex === -1 || departureDaysIndex === -1) return 0;

  let updated = 0;
  for (let index = 1; index < values.length; index += 1) {
    const typeCode = String(values[index][typeCodeIndex] || "").trim().toUpperCase();
    const currentDays = String(values[index][departureDaysIndex] || "").trim();
    if (typeCode === REQUEST_TYPE.overnight && !currentDays) {
      sheet.getRange(index + 1, departureDaysIndex + 1, 1, 1).setValues([["JUMAAT"]]);
      updated += 1;
    }
  }
  return updated;
}

function isOutingConfigV2Enabled_() {
  const value = PropertiesService.getScriptProperties().getProperty(OUTING_CONFIG_V2_PROPERTY);
  return normalizeText_(value) === "true";
}

function getOutingTypeInput_(payload) {
  if (payload && payload.outing_type && typeof payload.outing_type === "object") {
    return payload.outing_type;
  }
  if (payload && payload.config && typeof payload.config === "object") {
    return payload.config;
  }
  return payload || {};
}

function getEditableOutingTypeFields_() {
  return [
    "display_name",
    "description",
    "active",
    "sort_order",
    "allowed_days",
    "application_open_date",
    "application_close_date",
    "application_open_time",
    "application_close_time",
    "departure_allowed_days",
    "earliest_departure_time",
    "fixed_return_time",
    "same_day_only",
    "require_leave_date",
    "require_return_date",
    "require_return_time",
    "require_departure_time",
    "require_guardian_phone",
    "require_guardian_relation",
    "require_emergency_reason",
    "require_purpose",
    "require_location",
    "require_vehicle",
    "require_warden_approval",
    "require_selfie"
  ];
}

function validateOutingTypeConfig_(input, options) {
  const data = input || {};
  const config = options || {};
  const typeCode = normalizeOutingTypeCode_(config.typeCode || data.type_code);
  const displayName = String(data.display_name || "").trim();
  const description = String(data.description || "").trim();

  if (config.requireTypeCode && !typeCode) {
    throw new Error("type_code diperlukan.");
  }
  if (!displayName) {
    throw new Error("display_name diperlukan.");
  }
  if (displayName.length > 100) {
    throw new Error("display_name terlalu panjang.");
  }
  if (description.length > 500) {
    throw new Error("description terlalu panjang.");
  }

  const sortOrder = Number(data.sort_order);
  if (!Number.isInteger(sortOrder) || sortOrder < 1 || sortOrder > 9999) {
    throw new Error("sort_order mesti nombor bulat antara 1 dan 9999.");
  }

  const result = {
    type_code: typeCode,
    display_name: displayName,
    description: description,
    sort_order: sortOrder,
    allowed_days: normalizeAllowedDays_(data.allowed_days),
    departure_allowed_days: normalizeOptionalAllowedDays_(data.departure_allowed_days)
  };

  OUTING_TYPE_TIME_FIELDS.forEach((field) => {
    result[field] = normalizeOptionalTime_(data[field], field);
  });
  OUTING_TYPE_DATE_FIELDS.forEach((field) => {
    result[field] = normalizeOptionalDate_(data[field], field);
  });
  if (result.application_open_date && result.application_close_date &&
      result.application_close_date < result.application_open_date) {
    throw new Error("Tarikh Permohonan Ditutup tidak boleh lebih awal daripada Tarikh Permohonan Dibuka.");
  }
  OUTING_TYPE_BOOLEAN_FIELDS.forEach((field) => {
    result[field] = requireBoolean_(data[field], field);
  });
  // Medan pilihan (14 Dis 2026): kosong/tiada kolum = false supaya config lama kekal sah.
  result.require_departure_time = normalizeStoredBoolean_(data.require_departure_time);

  return result;
}

function normalizeOutingTypeCode_(value) {
  const typeCode = String(value || "").trim().toUpperCase();
  if (!/^[A-Z][A-Z0-9_]{2,49}$/.test(typeCode)) {
    throw new Error("type_code mesti uppercase, bermula dengan huruf dan hanya mengandungi A-Z, 0-9 atau underscore.");
  }
  return typeCode;
}

function assertImmutableTypeCode_(typeCode, input) {
  const data = input || {};
  const submittedTypeCode = data.type_code || data.new_type_code || data.updated_type_code;
  if (submittedTypeCode && normalizeOutingTypeCode_(submittedTypeCode) !== typeCode) {
    throw new Error("type_code tidak boleh diubah selepas dicipta.");
  }
}

function normalizeAllowedDays_(value) {
  const allowedDayNames = ["AHAD", "ISNIN", "SELASA", "RABU", "KHAMIS", "JUMAAT", "SABTU"];
  const rawDays = Array.isArray(value) ? value : String(value || "").split(",");
  const days = [];

  rawDays.forEach((day) => {
    const normalizedDay = String(day || "").trim().toUpperCase();
    if (!normalizedDay) {
      return;
    }
    if (allowedDayNames.indexOf(normalizedDay) === -1) {
      throw new Error("allowed_days mengandungi hari yang tidak sah: " + normalizedDay);
    }
    if (days.indexOf(normalizedDay) === -1) {
      days.push(normalizedDay);
    }
  });

  if (days.length === 0) {
    throw new Error("allowed_days mesti mengandungi sekurang-kurangnya satu hari.");
  }
  return days.join(",");
}

function normalizeOptionalAllowedDays_(value) {
  const rawDays = Array.isArray(value) ? value : String(value || "").split(",");
  const hasConfiguredDay = rawDays.some((day) => String(day || "").trim() !== "");
  return hasConfiguredDay ? normalizeAllowedDays_(rawDays) : "";
}

function normalizeOptionalTime_(value, fieldName) {
  const text = String(value === undefined || value === null ? "" : value).trim();
  if (!text) {
    return "";
  }
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(text)) {
    throw new Error(fieldName + " mesti menggunakan format HH:mm atau dikosongkan.");
  }
  return text;
}

function normalizeOptionalDate_(value, fieldName) {
  if (value === undefined || value === null || value === "") {
    return "";
  }
  if (Object.prototype.toString.call(value) === "[object Date]") {
    if (isNaN(value.getTime())) {
      throw new Error(fieldName + " mesti menggunakan format YYYY-MM-DD atau dikosongkan.");
    }
    return Utilities.formatDate(value, "Asia/Kuala_Lumpur", "yyyy-MM-dd");
  }

  const text = String(value).trim();
  if (!text) {
    return "";
  }
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    throw new Error(fieldName + " mesti menggunakan format YYYY-MM-DD atau dikosongkan.");
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() + 1 !== month || parsed.getUTCDate() !== day) {
    throw new Error(fieldName + " tidak sah.");
  }
  return text;
}

function requireBoolean_(value, fieldName) {
  if (value !== true && value !== false) {
    throw new Error(fieldName + " mesti boolean true atau false.");
  }
  return value;
}

function normalizeStoredBoolean_(value) {
  if (value === true || value === false) {
    return value;
  }
  const normalized = normalizeText_(value);
  if (normalized === "true" || normalized === "ya" || normalized === "1") {
    return true;
  }
  return false;
}

function normalizeStoredBooleanStrictV220_(value, fieldName) {
  if (value === true || value === false) {
    return value;
  }
  const normalized = normalizeText_(value);
  if (normalized === "true" || normalized === "ya" || normalized === "1") {
    return true;
  }
  if (normalized === "false" || normalized === "tidak" || normalized === "0") {
    return false;
  }
  throw new Error((fieldName || "boolean") + " mesti boolean true atau false.");
}

function normalizeSheetTimeValue_(value) {
  if (value === undefined || value === null || value === "") {
    return "";
  }

  if (Object.prototype.toString.call(value) === "[object Date]") {
    if (isNaN(value.getTime())) {
      return "";
    }
    return Utilities.formatDate(value, "Asia/Kuala_Lumpur", "HH:mm");
  }

  const text = String(value).trim();
  const match = text.match(/^([01]\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/);
  return match ? match[1] + ":" + match[2] : "";
}

function normalizeSheetDateValue_(value) {
  try {
    return normalizeOptionalDate_(value, "Tarikh konfigurasi");
  } catch (error) {
    return "";
  }
}

function normalizeOutingTypeRecord_(row) {
  const source = row || {};
  const result = {};
  HEADERS.OUTING_TYPES.forEach((field) => {
    result[field] = source[field] === undefined || source[field] === null ? "" : source[field];
  });
  result.type_code = String(result.type_code || "").trim().toUpperCase();
  result.display_name = String(result.display_name || "").trim();
  result.description = String(result.description || "").trim();
  result.sort_order = Number(result.sort_order) || 0;
  result.allowed_days = String(result.allowed_days || "").trim().toUpperCase();
  result.departure_allowed_days = String(result.departure_allowed_days || "").trim().toUpperCase();
  OUTING_TYPE_TIME_FIELDS.forEach((field) => {
    result[field] = normalizeSheetTimeValue_(result[field]);
  });
  OUTING_TYPE_DATE_FIELDS.forEach((field) => {
    result[field] = normalizeSheetDateValue_(result[field]);
  });
  OUTING_TYPE_BOOLEAN_FIELDS.forEach((field) => {
    result[field] = normalizeStoredBoolean_(result[field]);
  });
  result.require_departure_time = normalizeStoredBoolean_(result.require_departure_time);
  result.config_version = Number(result.config_version) > 0
    ? Math.floor(Number(result.config_version))
    : 1;
  return result;
}

function toPublicOutingType_(row) {
  // Penanda versi backend: borang hanya buka Permintaan Khas jika GAS boleh menyimpannya.
  return Object.assign(pickDefined_(row, PUBLIC_OUTING_TYPE_FIELDS), { special_request_enabled: true });
}

function toAdminOutingType_(row) {
  const result = pickDefined_(row, HEADERS.OUTING_TYPES);
  OUTING_TYPE_TIME_FIELDS.forEach((field) => {
    result[field] = normalizeSheetTimeValue_(result[field]);
  });
  OUTING_TYPE_DATE_FIELDS.forEach((field) => {
    result[field] = normalizeSheetDateValue_(result[field]);
  });
  return result;
}

function pickDefined_(object, keys) {
  const result = {};
  keys.forEach((key) => {
    result[key] = object[key] === undefined || object[key] === null ? "" : object[key];
  });
  return result;
}

function sortOutingTypes_(rows) {
  return rows.slice().sort((left, right) => {
    const sortDifference = Number(left.sort_order || 0) - Number(right.sort_order || 0);
    if (sortDifference !== 0) {
      return sortDifference;
    }
    return String(left.display_name || left.type_code || "")
      .localeCompare(String(right.display_name || right.type_code || ""));
  });
}

function findOutingTypeRowByCode_(sheet, typeCode) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) {
    return null;
  }
  const headers = values[0].map((header) => String(header).trim());
  const typeCodeIndex = headers.indexOf("type_code");
  if (typeCodeIndex === -1) {
    return null;
  }

  for (let index = 1; index < values.length; index += 1) {
    if (normalizeText_(values[index][typeCodeIndex]) === normalizeText_(typeCode)) {
      const record = {};
      headers.forEach((header, columnIndex) => {
        record[header] = SHEET_TIME_ONLY_FIELDS.indexOf(header) !== -1
          ? normalizeSheetTimeValue_(values[index][columnIndex])
          : values[index][columnIndex];
      });
      return {
        sheet: sheet,
        rowNumber: index + 1,
        record: record
      };
    }
  }
  return null;
}

function validateExpectedConfigVersion_(value) {
  const version = Number(value);
  if (!Number.isInteger(version) || version < 1) {
    throw new Error("expected_config_version mesti nombor bulat positif.");
  }
  return version;
}

function assertConfigVersionMatches_(currentVersion, expectedVersion) {
  if (Number(currentVersion) !== Number(expectedVersion)) {
    throw new Error(
      "CONFIG_VERSION_CONFLICT: konfigurasi telah berubah. Muat semula sebelum menyimpan."
    );
  }
}

function getOutingTypeChanges_(current, next) {
  const changes = {};
  getEditableOutingTypeFields_().forEach((field) => {
    if (field === "active") {
      return;
    }
    if (String(current[field]) !== String(next[field])) {
      changes[field] = { from: current[field], to: next[field] };
    }
  });
  return changes;
}

function getSafeAdminIdentity_(admin) {
  return String(admin.admin_id || admin.nama_admin || "ADMIN").trim().slice(0, 100);
}

function withScriptLock_(callback, timeoutMessage) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    const safeTimeoutMessage = typeof timeoutMessage === "string" && timeoutMessage.trim()
      ? timeoutMessage.trim()
      : "Konfigurasi sedang dikemas kini. Sila cuba sebentar lagi.";
    throw new Error(safeTimeoutMessage);
  }
  try {
    return callback();
  } finally {
    lock.releaseLock();
  }
}

function getStudents() {
  return getCachedOrLoad_("students", SCRIPT_CACHE.ttl.students, isCachedStudentDirectory_, function () {
    const sheet = getSheet_(SHEETS.students);
    return getRowsAsObjects_(sheet)
      .filter((row) => isActive_(row.status))
      .map((row) => pick_(row, ["student_id", "nama", "kelas"]));
  });
}

function getWardens() {
  return getCachedOrLoad_("wardens", SCRIPT_CACHE.ttl.wardens, isCachedWardenDirectory_, function () {
    const sheet = getSheet_(SHEETS.wardens);
    return getRowsAsObjects_(sheet)
      .filter((row) => isActive_(row.status))
      .map((row) => ({
        warden_id: row.warden_id || "",
        nama_warden: row.nama_warden || "",
        staffRole: deriveWardenStaffRole(row),
        status: row.status || ""
      }));
  });
}

function getGuards() {
  return getCachedOrLoad_("guards", SCRIPT_CACHE.ttl.guards, isCachedGuardDirectory_, function () {
    const sheet = getSheet_(SHEETS.guards);
    return getRowsAsObjects_(sheet)
      .filter((row) => isActive_(row.status))
      .map((row) => ({
        nama_guard: row.nama_guard || ""
      }));
  });
}

function loginStudent(payload) {
  const studentId = payload.student_id || payload.id;
  const noMatrik = payload.no_matrik || payload.matric;

  if (!studentId || !noMatrik) {
    throw new Error("student_id dan no_matrik diperlukan.");
  }

  const student = findActiveStudent_(studentId, noMatrik);

  if (!student) {
    throw new Error("Pelajar tidak dijumpai atau tidak aktif.");
  }

  const result = pick_(student, ["student_id", "no_matrik", "nama", "email", "no_tel", "kelas", "jantina", "status"]);
  result.has_profile_photo = hasCellValue_(student.photo_file_id);
  result.photo_updated_at = student.photo_updated_at || "";
  return result;
}

function loginWarden(payload) {
  const wardenName = String(payload.nama_warden || payload.warden_name || payload.name || "").trim();
  const pin = String(payload.pin === undefined || payload.pin === null ? "" : payload.pin).trim();

  if (!wardenName || !pin) {
    throw new Error("Nama warden atau PIN tidak sah.");
  }

  const warden = findActiveWarden_(wardenName, pin);
  if (!warden) {
    throw new Error("Nama warden atau PIN tidak sah.");
  }

  return {
    warden_id: warden.warden_id || "",
    nama_warden: warden.nama_warden || "",
    staffRole: deriveWardenStaffRole(warden),
    email: warden.email || "",
    no_tel: warden.no_tel || "",
    status: warden.status || "",
    catatan: warden.catatan || ""
  };
}

function loginGuard(payload) {
  const guardName = String(payload.nama_guard || payload.guard_name || payload.name || "").trim();
  const pin = String(payload.pin === undefined || payload.pin === null ? "" : payload.pin).trim();

  if (!guardName || !pin) {
    throw new Error("Nama guard atau PIN tidak sah.");
  }

  const guard = findActiveGuard_(guardName, pin);
  if (!guard) {
    throw new Error("Nama guard atau PIN tidak sah.");
  }

  return {
    guard_id: guard.guard_id || "",
    nama_guard: guard.nama_guard || "",
    email: guard.email || "",
    no_tel: guard.no_tel || "",
    status: guard.status || "",
    catatan: guard.catatan || ""
  };
}

function loginAdmin(payload) {
  const admin = validateAdminCredentials_(payload);
  return pick_(admin, ["admin_id", "nama_admin", "status", "catatan", "created_at", "updated_at"]);
}

function validateAdminCredentials_(payload) {
  const data = payload || {};
  const adminId = String(data.admin_id || "").trim();
  const adminName = String(data.nama_admin || data.admin_name || data.name || "").trim();
  const pin = String(data.pin === undefined || data.pin === null ? "" : data.pin).trim();

  if ((!adminId && !adminName) || !pin) {
    throw new Error("ID atau nama Admin dan PIN diperlukan.");
  }

  const admin = getAdminByCredentials_(adminId, adminName, pin);
  if (!admin) {
    throw new Error("Admin tidak dijumpai, tidak aktif atau PIN tidak sah.");
  }

  return admin;
}

function getAdminByCredentials_(adminId, adminName, pin) {
  const normalizedId = normalizeText_(adminId);
  const normalizedName = normalizeText_(adminName);
  const normalizedPin = String(pin === undefined || pin === null ? "" : pin).trim();

  if ((!normalizedId && !normalizedName) || !normalizedPin) {
    return null;
  }

  const throttleKeys = [normalizedId, normalizedName];
  assertLoginNotLocked_("admin", throttleKeys);
  const match = getRowsAsObjects_(getSheet_(SHEETS.adminUsers)).find((admin) => {
    const identityMatches =
      (normalizedId && normalizeText_(admin.admin_id) === normalizedId) ||
      (normalizedName && normalizeText_(admin.nama_admin) === normalizedName);
    return identityMatches &&
      isActive_(admin.status) &&
      String(admin.pin === undefined || admin.pin === null ? "" : admin.pin).trim() === normalizedPin;
  }) || null;
  recordLoginResult_("admin", throttleKeys, Boolean(match));
  return match;
}

function getOutingTypes() {
  const configEnabled = isOutingConfigV2Enabled_();
  const cacheName = configEnabled ? "outingTypesConfig" : "outingTypesLegacy";
  return getCachedOrLoad_(cacheName, SCRIPT_CACHE.ttl.outingTypes, isCachedPublicOutingTypes_, function () {
    if (!configEnabled) {
      return getLegacyPublicOutingTypes_();
    }

    const rows = getRowsAsObjects_(getSheet_(SHEETS.outingTypes));
    if (rows.length === 0) {
      return getLegacyPublicOutingTypes_();
    }

    return sortOutingTypes_(rows
      .map(normalizeOutingTypeRecord_)
      .filter((row) => row.active))
      .map(toPublicOutingType_);
  });
}

function getLegacyPublicOutingTypes_() {
  return sortOutingTypes_(getDefaultOutingTypeSeedsV200_("", "")
    .map((row) => Object.assign({}, row, {
      departure_allowed_days: "",
      earliest_departure_time: ""
    }))
    .map(normalizeOutingTypeRecord_)
    .filter((row) => row.active))
    .map(toPublicOutingType_);
}

function getAdminOutingTypes(payload) {
  validateAdminCredentials_(payload);
  return sortOutingTypes_(getRowsAsObjects_(getSheet_(SHEETS.outingTypes))
    .map(normalizeOutingTypeRecord_))
    .map(toAdminOutingType_);
}

function getOutingConfigReadiness(payload) {
  validateAdminCredentials_(payload);
  const configModeEnabled = isOutingConfigV2Enabled_();
  const assessment = assessOutingConfigReadinessV220_();
  return {
    config_mode: configModeEnabled ? "CONFIG_DRIVEN" : "LEGACY",
    config_mode_label: configModeEnabled ? "Config-driven (Active)" : "Legacy (Production)",
    ready: assessment.reasons.length === 0,
    readiness_label: assessment.reasons.length === 0 ? "Ready" : "Not Ready",
    active_type_count: assessment.active_type_count,
    reasons: assessment.reasons,
    checked_at: now_()
  };
}

function deriveWardenStaffRole(wardenRecord) {
  const wardenId = String(wardenRecord && wardenRecord.warden_id || "").trim();
  if (/^HEP-/i.test(wardenId)) return "HEP";
  if (/^W-/i.test(wardenId)) return "WARDEN";
  return "WARDEN";
}

function getWardenApprovalRoleDirectory_() {
  const rolesByName = {};
  getRowsAsObjects_(getSheet_(SHEETS.wardens)).forEach((warden) => {
    const nameKey = normalizeText_(warden.nama_warden);
    if (nameKey && !rolesByName[nameKey]) {
      rolesByName[nameKey] = deriveWardenStaffRole(warden);
    }
  });
  return rolesByName;
}

function resolveWardenApprovalRole_(record, rolesByName) {
  if (record && (record.warden_approve_role === "HEP" || record.warden_approve_role === "WARDEN")) {
    return record.warden_approve_role;
  }
  const nameKey = normalizeText_(record && record.warden_approve_by);
  if (!nameKey) return "WARDEN";
  const directory = rolesByName || getWardenApprovalRoleDirectory_();
  return directory[nameKey] === "HEP" ? "HEP" : "WARDEN";
}

function addWardenApprovalRoles_(rows) {
  const rolesByName = getWardenApprovalRoleDirectory_();
  return (rows || []).map((row) => Object.assign({}, row, {
    warden_approve_role: resolveWardenApprovalRole_(row, rolesByName)
  }));
}

function wardenApprovalStatusLabel_(record) {
  return resolveWardenApprovalRole_(record) === "HEP" ? "Diluluskan HEP" : "Diluluskan Warden";
}

function wardenApprovalActorLabel_(record) {
  return resolveWardenApprovalRole_(record) === "HEP" ? "HEP" : "Warden";
}

function assessOutingConfigReadinessV220_() {
  const reasons = [];
  let activeTypeCount = 0;
  let spreadsheet;
  let sheet;

  try {
    spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    sheet = spreadsheet.getSheetByName(SHEETS.outingTypes);
  } catch (error) {
    reasons.push("OUTING_TYPES tidak dapat dibaca.");
    return { active_type_count: 0, reasons: reasons };
  }
  if (!sheet) {
    reasons.push("Sheet OUTING_TYPES belum wujud.");
    return { active_type_count: 0, reasons: reasons };
  }

  const values = sheet.getDataRange().getValues();
  if (!values.length) {
    reasons.push("OUTING_TYPES tidak mempunyai header.");
    return { active_type_count: 0, reasons: reasons };
  }
  const headers = values[0].map((header) => String(header || "").trim());
  const missingHeaders = HEADERS.OUTING_TYPES.filter((header) => (
    headers.indexOf(header) === -1 && OPTIONAL_OUTING_TYPE_HEADERS.indexOf(header) === -1
  ));
  if (missingHeaders.length) {
    reasons.push("Header OUTING_TYPES tidak lengkap: " + missingHeaders.join(", ") + ".");
    return { active_type_count: 0, reasons: reasons };
  }

  const seenTypeCodes = {};
  values.slice(1).forEach((cells, rowIndex) => {
    const row = {};
    headers.forEach((header, columnIndex) => {
      row[header] = cells[columnIndex];
    });
    if (!headers.some((header) => hasCellValue_(row[header]))) {
      return;
    }

    const sheetRow = rowIndex + 2;
    const rawTypeCode = String(row.type_code || "").trim().toUpperCase();
    const typeLabel = rawTypeCode || "baris " + sheetRow;
    if (rawTypeCode) {
      if (seenTypeCodes[rawTypeCode]) {
        reasons.push("Kod jenis pendua: " + rawTypeCode + ".");
      } else {
        seenTypeCodes[rawTypeCode] = true;
      }
    }

    let active;
    try {
      active = normalizeStoredBooleanStrictV220_(row.active, "active");
    } catch (error) {
      reasons.push(typeLabel + ": " + error.message);
      return;
    }
    if (!active) {
      return;
    }
    activeTypeCount += 1;

    try {
      const stored = Object.assign({}, row);
      OUTING_TYPE_BOOLEAN_FIELDS.forEach((field) => {
        stored[field] = normalizeStoredBooleanStrictV220_(stored[field], field);
      });
      OUTING_TYPE_TIME_FIELDS.forEach((field) => {
        const normalizedTime = normalizeSheetTimeValue_(stored[field]);
        if (hasCellValue_(stored[field]) && !normalizedTime) {
          throw new Error(field + " mesti menggunakan format HH:mm.");
        }
        stored[field] = normalizedTime;
      });
      OUTING_TYPE_DATE_FIELDS.forEach((field) => {
        stored[field] = normalizeOptionalDate_(stored[field], field);
      });
      const configVersion = Number(stored.config_version);
      if (!Number.isInteger(configVersion) || configVersion < 1) {
        throw new Error("config_version mesti nombor bulat positif.");
      }
      const validated = validateOutingTypeConfig_(stored, {
        requireTypeCode: true,
        typeCode: stored.type_code
      });
      if (validated.departure_allowed_days && !validated.same_day_only && !validated.require_leave_date) {
        throw new Error("departure_allowed_days memerlukan require_leave_date=true.");
      }
    } catch (error) {
      reasons.push(typeLabel + ": " + (error.message || "konfigurasi tidak sah."));
    }
  });

  if (activeTypeCount === 0) {
    reasons.push("Sekurang-kurangnya satu jenis outing aktif diperlukan.");
  }
  return {
    active_type_count: activeTypeCount,
    reasons: Array.from(new Set(reasons))
  };
}

function getStudentInput_(payload) {
  if (payload && payload.student && typeof payload.student === "object") {
    return payload.student;
  }
  return payload || {};
}

function normalizeStudentStatus_(value, useDefault) {
  const normalized = String(value === undefined || value === null ? "" : value)
    .trim()
    .toUpperCase()
    .replace(/\s+/g, " ");
  if (!normalized && useDefault) {
    return "AKTIF";
  }
  if (normalized !== "AKTIF" && normalized !== "TIDAK AKTIF") {
    throw new Error("status pelajar mesti AKTIF atau TIDAK AKTIF.");
  }
  return normalized;
}

function validateStudentInput_(input, options) {
  const source = input || {};
  const config = options || {};
  const studentId = String(config.studentId || source.student_id || "").trim();
  const noMatrik = String(source.no_matrik === undefined || source.no_matrik === null ? "" : source.no_matrik).trim();
  const nama = String(source.nama || "").trim();
  const email = String(source.email || "").trim();
  const noTel = String(source.no_tel === undefined || source.no_tel === null ? "" : source.no_tel).trim();
  const kelas = String(source.kelas || "").trim().toUpperCase();
  const jantina = String(source.jantina || "").trim();
  const catatan = String(source.catatan || "").trim();

  if (!studentId) {
    throw new Error("student_id diperlukan.");
  }
  if (studentId.length > 100 || /[\u0000-\u001F\u007F]/.test(studentId)) {
    throw new Error("student_id tidak sah.");
  }
  if (!noMatrik) {
    throw new Error("no_matrik diperlukan.");
  }
  if (noMatrik.length > 100 || /[\u0000-\u001F\u007F]/.test(noMatrik)) {
    throw new Error("no_matrik tidak sah.");
  }
  if (!nama) {
    throw new Error("nama pelajar diperlukan.");
  }
  if (nama.length > 200) {
    throw new Error("nama pelajar terlalu panjang.");
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("email pelajar tidak sah.");
  }
  if (email.length > 200) {
    throw new Error("email pelajar terlalu panjang.");
  }
  if (noTel.length > 50) {
    throw new Error("no_tel pelajar terlalu panjang.");
  }
  const allowedGroupCodes = Array.isArray(config.allowedGroupCodes) ? config.allowedGroupCodes : null;
  if (allowedGroupCodes ? allowedGroupCodes.indexOf(kelas) === -1 : ["A2", "A3", "LI"].indexOf(kelas) === -1) {
    throw new Error(allowedGroupCodes ? "Kumpulan pelajar tidak sah." : "kelas pelajar mesti A2, A3 atau LI.");
  }
  if (jantina.length > 50) {
    throw new Error("jantina pelajar terlalu panjang.");
  }
  if (catatan.length > 500) {
    throw new Error("catatan pelajar terlalu panjang.");
  }

  return {
    student_id: studentId,
    no_matrik: noMatrik,
    nama: nama,
    email: email,
    no_tel: noTel,
    kelas: kelas,
    jantina: jantina,
    status: normalizeStudentStatus_(source.status, Boolean(config.defaultActive)),
    catatan: catatan
  };
}

function normalizeStudentRecord_(row) {
  const source = row || {};
  return {
    student_id: String(source.student_id || "").trim(),
    no_matrik: String(source.no_matrik === undefined || source.no_matrik === null ? "" : source.no_matrik).trim(),
    nama: String(source.nama || "").trim(),
    email: String(source.email || "").trim(),
    no_tel: String(source.no_tel === undefined || source.no_tel === null ? "" : source.no_tel).trim(),
    kelas: String(source.kelas || "").trim().toUpperCase(),
    jantina: String(source.jantina || "").trim(),
    status: String(source.status || "").trim().toUpperCase(),
    catatan: String(source.catatan || "").trim(),
    institution_code: String(source.institution_code || "").trim().toUpperCase(),
    has_profile_photo: hasCellValue_(source.photo_file_id),
    photo_updated_at: normalizeProfilePhotoUpdatedAt_(source.photo_updated_at)
  };
}

function normalizeProfilePhotoUpdatedAt_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, "Asia/Kuala_Lumpur", "yyyy-MM-dd HH:mm:ss");
  }
  return String(value === undefined || value === null ? "" : value).trim();
}

function sortAdminStudents_(rows) {
  const classOrder = { A2: 1, A3: 2, LI: 3 };
  return rows.slice().sort((left, right) => {
    const classDifference = (classOrder[left.kelas] || 99) - (classOrder[right.kelas] || 99);
    if (classDifference !== 0) {
      return classDifference;
    }
    return String(left.nama || left.student_id || "")
      .localeCompare(String(right.nama || right.student_id || ""));
  });
}

function findStudentRowById_(sheet, studentId) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) {
    return null;
  }
  const headers = values[0].map((header) => String(header).trim());
  const studentIdIndex = headers.indexOf("student_id");
  if (studentIdIndex === -1) {
    return null;
  }
  for (let index = 1; index < values.length; index += 1) {
    if (normalizeText_(values[index][studentIdIndex]) === normalizeText_(studentId)) {
      const record = {};
      headers.forEach((header, columnIndex) => {
        record[header] = values[index][columnIndex];
      });
      return { sheet: sheet, rowNumber: index + 1, record: record };
    }
  }
  return null;
}

function findStudentRowByMatric_(sheet, noMatrik, excludedStudentId) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) {
    return null;
  }
  const headers = values[0].map((header) => String(header).trim());
  const studentIdIndex = headers.indexOf("student_id");
  const matricIndex = headers.indexOf("no_matrik");
  if (studentIdIndex === -1 || matricIndex === -1) {
    return null;
  }
  for (let index = 1; index < values.length; index += 1) {
    const sameMatric = normalizeText_(values[index][matricIndex]) === normalizeText_(noMatrik);
    const isExcluded = excludedStudentId
      && normalizeText_(values[index][studentIdIndex]) === normalizeText_(excludedStudentId);
    if (sameMatric && !isExcluded) {
      return { rowNumber: index + 1 };
    }
  }
  return null;
}

function getAdminStudents(payload) {
  validateAdminCredentials_(payload);
  const rows = getRowsAsObjects_(getSheet_(SHEETS.students)).map(normalizeStudentRecord_);
  const assignmentConfig = getStudentAssignmentConfigV240_();
  return assignmentConfig
    ? sortAdminStudentsByConfigV240_(rows, assignmentConfig.groups)
    : sortAdminStudents_(rows);
}

function createStudent(payload) {
  const admin = validateAdminCredentials_(payload);
  const input = getStudentInput_(payload);
  return withScriptLock_(function () {
    const sheet = getSheet_(SHEETS.students);
    const assignmentConfig = getStudentAssignmentConfigV240_();
    const validated = assignmentConfig
      ? validateAdminStudentAssignmentV240_(input, { defaultActive: true }, assignmentConfig, null)
      : validateStudentInput_(input, { defaultActive: true });
    if (findStudentRowById_(sheet, validated.student_id)) {
      throw new Error("student_id telah wujud.");
    }
    if (findStudentRowByMatric_(sheet, validated.no_matrik, "")) {
      throw new Error("no_matrik telah wujud.");
    }
    appendObjectRow_(sheet, assignmentConfig ? STUDENT_HEADERS_V240 : HEADERS.STUDENTS, validated);
    invalidateStudentDirectoryCache_();
    const adminIdentity = getSafeAdminIdentity_(admin);
    appendAuditLog(
      "CREATE_STUDENT",
      "",
      "Admin",
      adminIdentity,
      JSON.stringify({ kelas: validated.kelas, institution_code: validated.institution_code || "", status: validated.status }),
      "STUDENT",
      validated.student_id
    );
    return normalizeStudentRecord_(validated);
  });
}

function updateStudent(payload) {
  const admin = validateAdminCredentials_(payload);
  const studentId = String(payload && payload.student_id || "").trim();
  const input = getStudentInput_(payload);
  if (!studentId) {
    throw new Error("student_id diperlukan.");
  }
  if (input.student_id && normalizeText_(input.student_id) !== normalizeText_(studentId)) {
    throw new Error("student_id tidak boleh diubah selepas dicipta.");
  }

  return withScriptLock_(function () {
    const sheet = getSheet_(SHEETS.students);
    const found = findStudentRowById_(sheet, studentId);
    if (!found) {
      throw new Error("Pelajar tidak dijumpai.");
    }
    const current = normalizeStudentRecord_(found.record);
    const merged = { ...current };
    ["no_matrik", "nama", "email", "no_tel", "kelas", "institution_code", "jantina", "status", "catatan"]
      .forEach((field) => {
        if (Object.prototype.hasOwnProperty.call(input, field)) {
          merged[field] = input[field];
        }
      });
    const assignmentConfig = getStudentAssignmentConfigV240_();
    const validated = assignmentConfig
      ? validateAdminStudentAssignmentV240_(merged, { studentId: current.student_id }, assignmentConfig, current)
      : validateStudentInput_(merged, { studentId: current.student_id });
    if (findStudentRowByMatric_(sheet, validated.no_matrik, current.student_id)) {
      throw new Error("no_matrik telah wujud.");
    }
    const changes = {};
    const changeFields = ["no_matrik", "nama", "email", "no_tel", "kelas", "jantina", "status", "catatan"];
    if (assignmentConfig) changeFields.push("institution_code");
    changeFields
      .forEach((field) => {
        if (String(current[field] || "") !== String(validated[field] || "")) {
          changes[field] = true;
        }
      });
    const changedFields = Object.keys(changes);
    if (!changedFields.length) {
      throw new Error("Tiada perubahan pelajar untuk disimpan.");
    }
    updateRowByHeaders_(sheet, found.rowNumber, validated);
    invalidateStudentDirectoryCache_();
    const adminIdentity = getSafeAdminIdentity_(admin);
    appendAuditLog(
      "UPDATE_STUDENT",
      "",
      "Admin",
      adminIdentity,
      JSON.stringify({ changed_fields: changedFields }),
      "STUDENT",
      current.student_id
    );
    return normalizeStudentRecord_(validated);
  });
}

// 14 Dis 2026: Admin tutup rekod KELUAR yang tidak akan kembali (cth pelajar dibuang/tarik diri).
// Status terminal DITUTUP_ADMIN (bukan SELESAI), rekod sejarah dikekalkan, audit ADMIN_CLOSE_REQUEST.
function closeRequestByAdmin(payload) {
  payload = payload || {};
  const admin = validateAdminCredentials_(payload);
  const requestId = String(payload.request_id || "").trim();
  const reason = String(payload.sebab || payload.reason || "").trim();
  if (!requestId) {
    throw new Error("request_id diperlukan.");
  }
  if (reason.length < 5 || reason.length > 300) {
    throw new Error("Sebab tutup rekod mesti 5 hingga 300 aksara.");
  }
  const adminIdentity = getSafeAdminIdentity_(admin);

  const transition = withScriptLock_(function () {
    const sheet = getSheet_(SHEETS.requests);
    ensureHeaders_(sheet, HEADERS.OUTING_REQUESTS);
    const found = findRowByRequestId_(requestId);
    if (!found) {
      throw new Error("Permohonan tidak dijumpai.");
    }
    const currentStatus = String(found.record.status || "").trim();
    if (currentStatus === STATUS.adminClosed) {
      throw new Error("Rekod ini sudah ditutup oleh Admin.");
    }
    if (currentStatus !== STATUS.out) {
      throw new Error("Hanya rekod status KELUAR boleh ditutup oleh Admin.");
    }
    const closedAt = now_();
    const late = determineHistoricalLateValue_(found.record, new Date());
    const updates = {
      status: STATUS.adminClosed,
      lewat: late,
      sebab_tutup_admin: reason,
      masa_tutup_admin: closedAt,
      ditutup_oleh: adminIdentity
    };
    updateRowByHeaders_(found.sheet || sheet, found.rowNumber, updates);
    SpreadsheetApp.flush();
    return { found: found, updates: updates, previousStatus: currentStatus };
  }, "Permohonan sedang dikemas kini. Sila cuba sebentar lagi.");

  invalidateOperationalRecordsCache_();
  appendAuditLog("ADMIN_CLOSE_REQUEST", requestId, "Admin", adminIdentity, JSON.stringify({
    student_name: transition.found.record.nama || "",
    no_matrik: String(transition.found.record.no_matrik || ""),
    jenis_permohonan: transition.found.record.jenis_permohonan || "",
    status: { from: transition.previousStatus, to: STATUS.adminClosed },
    lewat: transition.updates.lewat,
    sebab: reason
  }));
  return Object.assign({}, transition.found.record, transition.updates, {
    message: "Rekod telah ditutup oleh Admin."
  });
}

function toggleStudentStatus(payload) {
  payload = payload || {};
  if (Object.prototype.hasOwnProperty.call(payload, "active")) {
    requireBoolean_(payload.active, "active");
  }
  const admin = validateAdminCredentials_(payload);
  const studentId = String(payload && payload.student_id || "").trim();
  const requestedStatus = Object.prototype.hasOwnProperty.call(payload || {}, "active")
    ? (payload.active === true ? "AKTIF" : "TIDAK AKTIF")
    : normalizeStudentStatus_(payload && payload.status, false);
  if (!studentId) {
    throw new Error("student_id diperlukan.");
  }

  return withScriptLock_(function () {
    const sheet = getSheet_(SHEETS.students);
    const found = findStudentRowById_(sheet, studentId);
    if (!found) {
      throw new Error("Pelajar tidak dijumpai.");
    }
    const current = normalizeStudentRecord_(found.record);
    if (current.status === requestedStatus) {
      throw new Error(requestedStatus === "AKTIF" ? "Pelajar sudah aktif." : "Pelajar sudah tidak aktif.");
    }
    updateRowByHeaders_(sheet, found.rowNumber, { status: requestedStatus });
    invalidateStudentDirectoryCache_();
    const adminIdentity = getSafeAdminIdentity_(admin);
    appendAuditLog(
      requestedStatus === "AKTIF" ? "ACTIVATE_STUDENT" : "DEACTIVATE_STUDENT",
      "",
      "Admin",
      adminIdentity,
      JSON.stringify({ status: { from: current.status, to: requestedStatus } }),
      "STUDENT",
      current.student_id
    );
    return normalizeStudentRecord_({ ...current, status: requestedStatus });
  });
}

function normalizeStaffRole_(value) {
  const role = String(value || "").trim().toUpperCase();
  if (role !== "WARDEN" && role !== "GUARD") {
    throw new Error("role staff mesti WARDEN atau GUARD.");
  }
  return role;
}

function getStaffSheetConfig_(role) {
  const normalizedRole = normalizeStaffRole_(role);
  return normalizedRole === "WARDEN"
    ? { role: normalizedRole, sheetName: SHEETS.wardens, headers: HEADERS.WARDENS, idField: "warden_id", nameField: "nama_warden" }
    : { role: normalizedRole, sheetName: SHEETS.guards, headers: HEADERS.GUARDS, idField: "guard_id", nameField: "nama_guard" };
}

function normalizeStaffStatus_(value, useDefault) {
  const text = String(value === undefined || value === null ? "" : value).trim().toUpperCase().replace(/_/g, " ");
  if (!text && useDefault) return "Aktif";
  if (text === "AKTIF") return "Aktif";
  if (text === "TIDAK AKTIF") return "Tidak Aktif";
  throw new Error("status staff mesti Aktif atau Tidak Aktif.");
}

function toSafeAdminStaff_(row, config) {
  return {
    staff_id: String(row[config.idField] || "").trim(),
    nama: String(row[config.nameField] || "").trim(),
    role: config.role,
    status: normalizeStaffStatus_(row.status, true),
    email: String(row.email || "").trim(),
    no_tel: String(row.no_tel || "").trim(),
    catatan: String(row.catatan || "").trim(),
    pin_configured: Boolean(String(row.pin === undefined || row.pin === null ? "" : row.pin).trim())
  };
}

function findStaffRowById_(sheet, config, staffId) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return null;
  const headers = values[0].map((header) => String(header).trim());
  const idIndex = headers.indexOf(config.idField);
  if (idIndex === -1) return null;
  for (let index = 1; index < values.length; index += 1) {
    if (normalizeText_(values[index][idIndex]) === normalizeText_(staffId)) {
      const record = {};
      headers.forEach((header, columnIndex) => { record[header] = values[index][columnIndex]; });
      return { sheet: sheet, rowNumber: index + 1, record: record };
    }
  }
  return null;
}

function validateStaffInput_(input, config, options) {
  const source = input || {};
  const settings = options || {};
  const staffId = String(settings.staffId || source.staff_id || source[config.idField] || "").trim();
  const nama = String(source.nama || source[config.nameField] || "").trim();
  const pin = String(source.pin === undefined || source.pin === null ? "" : source.pin).trim();
  if (!staffId || staffId.length > 100) throw new Error("staff_id diperlukan dan mesti sah.");
  if (!nama || nama.length > 200) throw new Error("nama staff diperlukan dan mesti sah.");
  if (settings.requirePin && !pin) throw new Error("PIN diperlukan untuk staff baharu.");
  if (pin && (!/^\d{4,12}$/.test(pin))) throw new Error("PIN staff mesti 4 hingga 12 digit.");
  return {
    staff_id: staffId,
    nama: nama,
    email: String(source.email || "").trim(),
    no_tel: String(source.no_tel || "").trim(),
    pin: pin,
    status: normalizeStaffStatus_(source.status, Boolean(settings.defaultActive)),
    catatan: String(source.catatan || "").trim()
  };
}

function getAdminStaff(payload) {
  validateAdminCredentials_(payload);
  const rows = [];
  ["WARDEN", "GUARD"].forEach((role) => {
    const config = getStaffSheetConfig_(role);
    getRowsAsObjects_(getSheet_(config.sheetName)).forEach((row) => rows.push(toSafeAdminStaff_(row, config)));
  });
  return rows.sort((left, right) => left.role.localeCompare(right.role) || left.nama.localeCompare(right.nama, "ms", { sensitivity: "base" }));
}

function createStaff(payload) {
  const admin = validateAdminCredentials_(payload);
  const input = payload && payload.staff && typeof payload.staff === "object" ? payload.staff : payload || {};
  const config = getStaffSheetConfig_(input.role || payload.role);
  return withScriptLock_(function () {
    const sheet = getSheet_(config.sheetName);
    ensureHeaders_(sheet, config.headers);
    const validated = validateStaffInput_(input, config, { defaultActive: true, requirePin: true });
    if (findStaffRowById_(sheet, config, validated.staff_id)) throw new Error("staff_id telah wujud untuk role ini.");
    const duplicateName = getRowsAsObjects_(sheet).some((row) => normalizeText_(row[config.nameField]) === normalizeText_(validated.nama));
    if (duplicateName) throw new Error("Nama staff telah wujud untuk role ini.");
    const record = { email: validated.email, no_tel: validated.no_tel, pin: validated.pin, status: validated.status, catatan: validated.catatan };
    record[config.idField] = validated.staff_id;
    record[config.nameField] = validated.nama;
    appendObjectRow_(sheet, config.headers, record);
    invalidateStaffDirectoryCache_(config.role);
    appendAuditLog("CREATE_STAFF", "", "Admin", getSafeAdminIdentity_(admin), JSON.stringify({ role: config.role, status: validated.status }), "STAFF", config.role + ":" + validated.staff_id);
    return toSafeAdminStaff_(record, config);
  });
}

function updateStaff(payload) {
  const admin = validateAdminCredentials_(payload);
  const input = payload && payload.staff && typeof payload.staff === "object" ? payload.staff : payload || {};
  const config = getStaffSheetConfig_(payload.role || input.role);
  const staffId = String(payload.staff_id || input.staff_id || "").trim();
  if (!staffId) throw new Error("staff_id diperlukan.");
  return withScriptLock_(function () {
    const sheet = getSheet_(config.sheetName);
    const found = findStaffRowById_(sheet, config, staffId);
    if (!found) throw new Error("Staff tidak dijumpai.");
    const current = toSafeAdminStaff_(found.record, config);
    const validated = validateStaffInput_({ ...current, ...input, pin: input.pin || "", status: input.status || current.status }, config, { staffId: staffId });
    const duplicateName = getRowsAsObjects_(sheet).some((row) => normalizeText_(row[config.idField]) !== normalizeText_(staffId) && normalizeText_(row[config.nameField]) === normalizeText_(validated.nama));
    if (duplicateName) throw new Error("Nama staff telah wujud untuk role ini.");
    const updates = { email: validated.email, no_tel: validated.no_tel, status: validated.status, catatan: validated.catatan };
    updates[config.nameField] = validated.nama;
    if (validated.pin) updates.pin = validated.pin;
    updateRowByHeaders_(sheet, found.rowNumber, updates);
    invalidateStaffDirectoryCache_(config.role);
    const changedFields = Object.keys(updates).filter((field) => field !== "pin" && String(found.record[field] || "") !== String(updates[field] || ""));
    appendAuditLog("UPDATE_STAFF", "", "Admin", getSafeAdminIdentity_(admin), JSON.stringify({ role: config.role, changed_fields: changedFields }), "STAFF", config.role + ":" + staffId);
    if (validated.pin) appendAuditLog("RESET_STAFF_PIN", "", "Admin", getSafeAdminIdentity_(admin), JSON.stringify({ role: config.role }), "STAFF", config.role + ":" + staffId);
    return toSafeAdminStaff_({ ...found.record, ...updates }, config);
  });
}

function toggleStaffStatus(payload) {
  const admin = validateAdminCredentials_(payload);
  const config = getStaffSheetConfig_(payload && payload.role);
  const staffId = String(payload && payload.staff_id || "").trim();
  const active = requireBoolean_(payload && payload.active, "active");
  return withScriptLock_(function () {
    const sheet = getSheet_(config.sheetName);
    const found = findStaffRowById_(sheet, config, staffId);
    if (!found) throw new Error("Staff tidak dijumpai.");
    const status = active ? "Aktif" : "Tidak Aktif";
    if (isActive_(found.record.status) === active) throw new Error(active ? "Staff sudah aktif." : "Staff sudah tidak aktif.");
    updateRowByHeaders_(sheet, found.rowNumber, { status: status });
    invalidateStaffDirectoryCache_(config.role);
    appendAuditLog(active ? "ACTIVATE_STAFF" : "DEACTIVATE_STAFF", "", "Admin", getSafeAdminIdentity_(admin), JSON.stringify({ role: config.role, status: status }), "STAFF", config.role + ":" + staffId);
    return toSafeAdminStaff_({ ...found.record, status: status }, config);
  });
}

function createOutingType(payload) {
  const admin = validateAdminCredentials_(payload);
  const input = getOutingTypeInput_(payload);

  return withScriptLock_(function () {
    const sheet = getSheet_(SHEETS.outingTypes);
    ensureHeaders_(sheet, HEADERS.OUTING_TYPES);
    const typeCode = normalizeOutingTypeCode_(input.type_code || payload.type_code);

    if (findOutingTypeRowByCode_(sheet, typeCode)) {
      throw new Error("type_code telah wujud.");
    }

    const validated = validateOutingTypeConfig_(input, {
      requireTypeCode: true,
      typeCode: typeCode
    });
    const timestamp = now_();
    const adminIdentity = getSafeAdminIdentity_(admin);
    const record = {
      ...validated,
      config_version: 1,
      created_at: timestamp,
      created_by: adminIdentity,
      updated_at: timestamp,
      updated_by: adminIdentity
    };

    appendObjectRow_(sheet, HEADERS.OUTING_TYPES, record);
    invalidatePublicOutingTypesCache_();
    appendAuditLog(
      "CREATE_OUTING_TYPE",
      "",
      "Admin",
      adminIdentity,
      JSON.stringify({
        display_name: record.display_name,
        active: record.active,
        sort_order: record.sort_order,
        config_version: record.config_version
      }),
      "OUTING_TYPE",
      record.type_code
    );

    return normalizeOutingTypeRecord_(record);
  });
}

function updateOutingType(payload) {
  const admin = validateAdminCredentials_(payload);
  const typeCode = normalizeOutingTypeCode_(payload.type_code);
  const expectedVersion = validateExpectedConfigVersion_(payload.expected_config_version);
  const input = getOutingTypeInput_(payload);

  assertImmutableTypeCode_(typeCode, input);
  if (Object.prototype.hasOwnProperty.call(input, "active")) {
    throw new Error("Status active hanya boleh diubah melalui toggleOutingType.");
  }

  return withScriptLock_(function () {
    const sheet = getSheet_(SHEETS.outingTypes);
    ensureHeaders_(sheet, HEADERS.OUTING_TYPES);
    const found = findOutingTypeRowByCode_(sheet, typeCode);
    if (!found) {
      throw new Error("Jenis outing tidak dijumpai.");
    }

    const current = normalizeOutingTypeRecord_(found.record);
    assertConfigVersionMatches_(current.config_version, expectedVersion);
    const merged = { ...current };
    getEditableOutingTypeFields_().forEach((field) => {
      if (field !== "active" && Object.prototype.hasOwnProperty.call(input, field)) {
        merged[field] = input[field];
      }
    });

    const validated = validateOutingTypeConfig_(merged, {
      requireTypeCode: true,
      typeCode: typeCode
    });
    const changes = getOutingTypeChanges_(current, validated);
    if (Object.keys(changes).length === 0) {
      throw new Error("Tiada perubahan konfigurasi untuk disimpan.");
    }

    const adminIdentity = getSafeAdminIdentity_(admin);
    const updates = {
      ...validated,
      config_version: current.config_version + 1,
      updated_at: now_(),
      updated_by: adminIdentity
    };
    delete updates.created_at;
    delete updates.created_by;

    updateRowByHeaders_(sheet, found.rowNumber, updates);
    invalidatePublicOutingTypesCache_();
    appendAuditLog(
      "UPDATE_OUTING_TYPE",
      "",
      "Admin",
      adminIdentity,
      JSON.stringify({
        changes: changes,
        previous_config_version: current.config_version,
        config_version: updates.config_version
      }),
      "OUTING_TYPE",
      typeCode
    );

    return normalizeOutingTypeRecord_({
      ...current,
      ...updates,
      created_at: current.created_at,
      created_by: current.created_by
    });
  });
}

function toggleOutingType(payload) {
  const admin = validateAdminCredentials_(payload);
  const typeCode = normalizeOutingTypeCode_(payload.type_code);
  const expectedVersion = validateExpectedConfigVersion_(payload.expected_config_version);
  const requestedActive = requireBoolean_(payload.active, "active");

  return withScriptLock_(function () {
    const sheet = getSheet_(SHEETS.outingTypes);
    ensureHeaders_(sheet, HEADERS.OUTING_TYPES);
    const found = findOutingTypeRowByCode_(sheet, typeCode);
    if (!found) {
      throw new Error("Jenis outing tidak dijumpai.");
    }

    const current = normalizeOutingTypeRecord_(found.record);
    assertConfigVersionMatches_(current.config_version, expectedVersion);
    if (current.active === requestedActive) {
      throw new Error(requestedActive ? "Jenis outing sudah aktif." : "Jenis outing sudah tidak aktif.");
    }

    const adminIdentity = getSafeAdminIdentity_(admin);
    const updates = {
      active: requestedActive,
      config_version: current.config_version + 1,
      updated_at: now_(),
      updated_by: adminIdentity
    };
    updateRowByHeaders_(sheet, found.rowNumber, updates);
    invalidatePublicOutingTypesCache_();

    appendAuditLog(
      requestedActive ? "ACTIVATE_OUTING_TYPE" : "DEACTIVATE_OUTING_TYPE",
      "",
      "Admin",
      adminIdentity,
      JSON.stringify({
        active: { from: current.active, to: requestedActive },
        previous_config_version: current.config_version,
        config_version: updates.config_version
      }),
      "OUTING_TYPE",
      typeCode
    );

    return normalizeOutingTypeRecord_({ ...current, ...updates });
  });
}

function resolveSubmissionOutingTypeConfigV200_(requestType) {
  if (!isOutingConfigV2Enabled_()) {
    return null;
  }

  let typeCode = "";
  try {
    typeCode = normalizeOutingTypeCode_(requestType);
  } catch (error) {
    throw new Error("Jenis outing tidak tersedia.");
  }

  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEETS.outingTypes);
    if (!sheet) {
      throw new Error("MISSING_CONFIG_SHEET");
    }
    const found = findOutingTypeRowByCode_(sheet, typeCode);
    if (!found) {
      throw new Error("NOT_FOUND");
    }

    const stored = Object.assign({}, found.record);
    OUTING_TYPE_BOOLEAN_FIELDS.forEach((field) => {
      stored[field] = normalizeStoredBooleanStrictV220_(stored[field], field);
    });
    OUTING_TYPE_TIME_FIELDS.forEach((field) => {
      const normalizedTime = normalizeSheetTimeValue_(stored[field]);
      if (hasCellValue_(stored[field]) && !normalizedTime) {
        throw new Error("INVALID_TIME_CONFIG");
      }
      stored[field] = normalizedTime;
    });
    OUTING_TYPE_DATE_FIELDS.forEach((field) => {
      stored[field] = normalizeOptionalDate_(stored[field], field);
    });
    const validated = validateOutingTypeConfig_(stored, {
      requireTypeCode: true,
      typeCode: typeCode
    });
    const configVersion = Number(stored.config_version);

    if (!Number.isInteger(configVersion) || configVersion < 1) {
      throw new Error("INVALID_CONFIG_VERSION");
    }
    if (!validated.active) {
      throw new Error("INACTIVE");
    }

    validated.config_version = configVersion;
    return validated;
  } catch (error) {
    if (error && error.message === "INACTIVE") {
      throw new Error("Jenis outing tidak aktif dan tidak boleh dipohon.");
    }
    if (error && error.message === "NOT_FOUND") {
      throw new Error("Jenis outing tidak tersedia.");
    }
    throw new Error("Konfigurasi jenis outing tidak sah. Sila hubungi pentadbir.");
  }
}

function normalizeSubmissionDateV200_(value, fieldLabel, required) {
  if (!hasCellValue_(value)) {
    if (required) {
      throw new Error(fieldLabel + " diperlukan.");
    }
    return "";
  }

  const text = String(value).trim();
  const dateKey = normalizeDateKey_(value);
  if (!dateKey || (!/^\d{4}-\d{2}-\d{2}$/.test(text) && Object.prototype.toString.call(value) !== "[object Date]")) {
    throw new Error(fieldLabel + " tidak sah.");
  }

  const date = new Date(dateKey + "T00:00:00+08:00");
  if (isNaN(date.getTime()) || Utilities.formatDate(date, "Asia/Kuala_Lumpur", "yyyy-MM-dd") !== dateKey) {
    throw new Error(fieldLabel + " tidak sah.");
  }
  return dateKey;
}

function normalizeSubmissionTimeV200_(value, fieldLabel, required) {
  const text = String(value === undefined || value === null ? "" : value).trim();
  if (!text) {
    if (required) {
      throw new Error(fieldLabel + " diperlukan.");
    }
    return "";
  }
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(text)) {
    throw new Error(fieldLabel + " tidak sah.");
  }
  return text;
}

function isSubmissionTimeWithinWindowV200_(currentTime, openTime, closeTime) {
  if (openTime && closeTime) {
    return openTime <= closeTime
      ? currentTime >= openTime && currentTime <= closeTime
      : currentTime >= openTime || currentTime <= closeTime;
  }
  if (openTime) return currentTime >= openTime;
  if (closeTime) return currentTime <= closeTime;
  return true;
}

function requireSubmissionTextV200_(payload, keys, label, required) {
  const value = keys.reduce((current, key) => current || String(payload[key] || "").trim(), "");
  if (required && !value) {
    throw new Error(label + " diperlukan.");
  }
  return value;
}

function validateConfigDrivenSubmissionV200_(payload, config, now) {
  const submission = Object.assign({}, payload || {});
  const todayKey = formatDate_(now);
  const leaveDateKey = normalizeSubmissionDateV200_(
    submission.tarikh,
    "Tarikh keluar",
    config.require_leave_date
  );
  let returnDateKey = normalizeSubmissionDateV200_(
    submission.tarikh_balik,
    "Tarikh pulang ke asrama",
    config.require_return_date
  );
  const effectiveLeaveDateKey = leaveDateKey || todayKey;

  if (config.application_open_date && todayKey < config.application_open_date) {
    throw new Error(
      "Permohonan dibuka mulai " + formatOperationalDateMalayV220_(config.application_open_date) + "."
    );
  }
  if (config.application_close_date && todayKey > config.application_close_date) {
    throw new Error(
      "Tempoh permohonan telah ditutup pada " + formatOperationalDateMalayV220_(config.application_close_date) + "."
    );
  }

  if (returnDateKey && returnDateKey < effectiveLeaveDateKey) {
    throw new Error("Tarikh pulang ke asrama tidak boleh lebih awal daripada tarikh keluar.");
  }
  if (config.same_day_only) {
    if (!returnDateKey) {
      returnDateKey = effectiveLeaveDateKey;
    }
    if (returnDateKey !== effectiveLeaveDateKey) {
      throw new Error("Jenis outing ini mesti keluar dan pulang pada hari yang sama.");
    }
  }

  if (leaveDateKey && leaveDateKey < todayKey) {
    throw new Error("Tarikh keluar telah berlalu. Sila pilih hari ini atau tarikh akan datang.");
  }

  const allowedDays = String(config.allowed_days || "").split(",");
  const applicationDay = getDayNameFromDateKey_(formatDate_(now)).toUpperCase();
  if (allowedDays.indexOf(applicationDay) === -1) {
    throw new Error("Permohonan jenis outing ini tidak dibenarkan pada hari ini.");
  }

  validateRequestedDepartureV220_(leaveDateKey, config);

  const currentTime = Utilities.formatDate(now, "Asia/Kuala_Lumpur", "HH:mm");
  if (!isSubmissionTimeWithinWindowV200_(
    currentTime,
    config.application_open_time,
    config.application_close_time
  )) {
    throw new Error("Permohonan jenis outing ini belum dibuka atau telah ditutup.");
  }

  if (config.fixed_return_time) {
    submission.masa_balik_dijangka = config.fixed_return_time;
  } else {
    submission.masa_balik_dijangka = normalizeSubmissionTimeV200_(
      submission.masa_balik_dijangka,
      "Masa dijangka pulang ke asrama",
      config.require_return_time
    );
  }

  submission.masa_keluar_dirancang = normalizeSubmissionTimeV200_(
    submission.masa_keluar_dirancang,
    "Masa dirancang keluar",
    config.require_departure_time
  );
  if (submission.masa_keluar_dirancang) {
    const earliestDeparture = String(config.earliest_departure_time || "").trim();
    if (earliestDeparture && submission.masa_keluar_dirancang < earliestDeparture) {
      throw new Error("Masa dirancang keluar paling awal ialah " + formatOperationalTimeMalayV220_(earliestDeparture) + ".");
    }
    const plannedAt = new Date(effectiveLeaveDateKey + "T" + submission.masa_keluar_dirancang + ":00+08:00");
    if (config.require_departure_time && leaveDateKey && plannedAt.getTime() < now.getTime() - 15 * 60 * 1000) {
      throw new Error("Masa dirancang keluar telah berlalu. Semak pilihan AM/PM.");
    }
  }
  normalizeLocationPinV248_(submission, config.type_code);

  requireSubmissionTextV200_(submission, ["telefon_waris"], "Telefon waris", config.require_guardian_phone);
  requireSubmissionTextV200_(submission, ["hubungan_waris"], "Hubungan waris", config.require_guardian_relation);
  requireSubmissionTextV200_(submission, ["sebab_kecemasan"], "Sebab kecemasan", config.require_emergency_reason);
  requireSubmissionTextV200_(submission, ["tujuan", "purpose"], "Tujuan", config.require_purpose);
  requireSubmissionTextV200_(submission, ["lokasi", "location"], "Lokasi", config.require_location);
  requireSubmissionTextV200_(submission, ["jenis_kenderaan", "vehicle_type"], "Jenis kenderaan", config.require_vehicle);

  if (leaveDateKey) submission.tarikh = leaveDateKey;
  if (returnDateKey) submission.tarikh_balik = returnDateKey;
  submission.jenis_permohonan = config.type_code;
  return submission;
}

function getConfiguredDepartureDaysV220_(config) {
  return String(config && config.departure_allowed_days || "")
    .split(",")
    .map((day) => String(day || "").trim().toUpperCase())
    .filter(Boolean);
}

function validateRequestedDepartureV220_(leaveDateKey, config) {
  const departureDays = getConfiguredDepartureDaysV220_(config);
  if (!departureDays.length) return true;
  if (!leaveDateKey) {
    throw new Error("Tarikh keluar diperlukan untuk peraturan keluar jenis outing ini.");
  }
  const departureDay = getDayNameFromDateKey_(leaveDateKey).toUpperCase();
  if (departureDays.indexOf(departureDay) === -1) {
    const outingLabel = String(config && config.display_name || "Jenis outing ini").trim();
    throw new Error(
      outingLabel + " hanya dibenarkan keluar pada hari " +
      formatOperationalDaysMalayV220_(departureDays) + "."
    );
  }
  return true;
}

function formatOperationalDaysMalayV220_(days) {
  const labels = {
    AHAD: "Ahad",
    ISNIN: "Isnin",
    SELASA: "Selasa",
    RABU: "Rabu",
    KHAMIS: "Khamis",
    JUMAAT: "Jumaat",
    SABTU: "Sabtu"
  };
  const values = Array.from(new Set((days || [])
    .map((day) => labels[String(day || "").trim().toUpperCase()] || "")
    .filter(Boolean)));
  if (values.length <= 1) return values[0] || "yang dikonfigurasi";
  if (values.length === 2) return values[0] + " atau " + values[1];
  return values.slice(0, -1).join(", ") + " atau " + values[values.length - 1];
}

function formatOperationalTimeMalayV220_(timeValue) {
  const time = normalizeOptionalTime_(timeValue, "earliest_departure_time");
  if (!time) return "";
  const parts = time.split(":");
  const hour = Number(parts[0]);
  const minuteNumber = Number(parts[1]);
  const minute = parts[1];
  const displayHour = hour % 12 || 12;
  return displayHour + ":" + minute + " " + getMalayDaypartLabel_(hour, minuteNumber);
}

function getMalayDaypartLabel_(hour, minute) {
  const totalMinutes = (Number(hour) * 60) + Number(minute || 0);
  if (totalMinutes >= 60 && totalMinutes < 720) return "Pagi";
  if (totalMinutes >= 720 && totalMinutes < 780) return "Tengah Hari";
  if (totalMinutes >= 780 && totalMinutes < 1140) return "Petang";
  return "Malam";
}

function formatOperationalDateMalayV220_(dateKey) {
  const normalizedDateKey = normalizeDateKey_(dateKey);
  if (!normalizedDateKey) return "";
  const parts = normalizedDateKey.split("-");
  const months = [
    "Januari", "Februari", "Mac", "April", "Mei", "Jun",
    "Julai", "Ogos", "September", "Oktober", "November", "Disember"
  ];
  return Number(parts[2]) + " " + months[Number(parts[1]) - 1] + " " + parts[0];
}

function validateGuardDepartureV220_(record, config, now) {
  const approvedDateKey = normalizeDateKey_(record && record.tarikh);
  const todayKey = formatDate_(now);
  if (approvedDateKey && todayKey < approvedDateKey) {
    throw new Error(
      "Tarikh keluar yang diluluskan ialah " + formatOperationalDateMalayV220_(approvedDateKey) +
      ". Sahkan Keluar hanya boleh dibuat pada tarikh tersebut."
    );
  }

  const departureDays = getConfiguredDepartureDaysV220_(config);
  if (departureDays.length) {
    const actualDay = getDayNameFromDateKey_(todayKey).toUpperCase();
    if (departureDays.indexOf(actualDay) === -1) {
      const outingLabel = String(config && config.display_name || "Jenis outing ini").trim();
      throw new Error(
        outingLabel + " hanya dibenarkan keluar pada hari " +
        formatOperationalDaysMalayV220_(departureDays) + "."
      );
    }
  }

  const earliestTime = String(config && config.earliest_departure_time || "").trim();
  if (!earliestTime) return true;
  const currentTime = Utilities.formatDate(now, "Asia/Kuala_Lumpur", "HH:mm");
  if (currentTime < earliestTime) {
    throw new Error(
      "Pelajar hanya dibenarkan keluar mulai " + formatOperationalTimeMalayV220_(earliestTime) + "."
    );
  }
  return true;
}

function validateInitialRequestStatus_(status) {
  const normalizedStatus = String(status === undefined || status === null ? "" : status).trim();
  if (normalizedStatus !== STATUS.pending && normalizedStatus !== STATUS.approved) {
    throw new Error("Status awal permohonan tidak sah. Permohonan tidak disimpan.");
  }
  return normalizedStatus;
}

// Grab/e-hailing: plat hanya diketahui selepas pemandu terima tempahan, jadi ia diisi kemudian.
function isRideHailingVehicle_(vehicleType) {
  return normalizeText_(vehicleType) === "grab / e-hailing";
}

function validateRideHailingPlate_(value) {
  const plate = String(value === undefined || value === null ? "" : value).replace(/\s+/g, " ").trim();
  if (plate.length > 80) throw new Error("No. plat dan model tidak boleh melebihi 80 aksara.");
  if (!/[a-z]/i.test(plate) || !/\d/.test(plate)) {
    throw new Error("No. plat tidak sah. Contoh: VBK 1234, Perodua Bezza putih.");
  }
  return plate;
}

function updateRideHailingPlate(payload) {
  const data = payload || {};
  const requestId = String(data.request_id || "").trim();
  const studentId = String(data.student_id || "").trim();
  const noMatrik = String(data.no_matrik || "").trim();
  if (!requestId || !studentId || !noMatrik) {
    throw new Error("request_id, student_id dan no_matrik diperlukan.");
  }
  const plate = validateRideHailingPlate_(data.butiran_kenderaan);
  const student = findActiveStudent_(studentId, noMatrik);
  if (!student) throw new Error("Akses sesi pelajar tidak sah.");

  const change = withScriptLock_(function () {
    const found = findRowByRequestId_(requestId);
    if (!found) throw new Error("Permohonan tidak dijumpai.");
    const record = found.record;
    if (normalizeText_(record.student_id) !== normalizeText_(student.student_id)
        || normalizeText_(record.no_matrik) !== normalizeText_(student.no_matrik)) {
      throw new Error("Anda tidak dibenarkan mengubah permohonan pelajar lain.");
    }
    const status = String(record.status || "").trim().toUpperCase();
    if (status !== STATUS.approved && status !== STATUS.out) {
      throw new Error("No. plat Grab hanya boleh diisi selepas diluluskan dan sebelum anda disahkan pulang.");
    }
    if (!isRideHailingVehicle_(record.jenis_kenderaan)) {
      throw new Error("Permohonan ini bukan menggunakan Grab / e-hailing.");
    }
    const previous = String(record.butiran_kenderaan || "").trim();
    if (previous !== plate) {
      updateRowByHeaders_(found.sheet, found.rowNumber, { butiran_kenderaan: plate });
      SpreadsheetApp.flush();
    }
    return { previous: previous, record: record };
  }, "Permohonan sedang dikemas kini. Sila cuba sebentar lagi.");

  if (change.previous !== plate) {
    invalidateOperationalRecordsCache_();
    appendAuditLog("UPDATE_RIDE_HAILING_PLATE", requestId, "Student", student.nama, JSON.stringify({
      sebelum: change.previous, selepas: plate
    }));
    try {
      sendTelegramMessage_([
        "🚕 NO. PLAT GRAB " + (/\d/.test(change.previous) ? "DITUKAR" : "DIISI"),
        "",
        "Nama: " + (student.nama || "-"),
        "Kelas: " + (student.kelas || "-"),
        "No. Plat: " + plate,
        "Tunggu di luar gate utama ITU"
      ].join("\n"));
    } catch (telegramError) {
      console.warn("UPDATE_RIDE_HAILING_PLATE Telegram notification failed.");
    }
  }
  return { request_id: requestId, butiran_kenderaan: plate };
}

// Permintaan khas pelajar (23 Dis 2026): teks bebas + tanda kenderaan perlu masuk kawasan ITU.
function normalizeSpecialRequestV251_(payload) {
  const data = payload || {};
  const text = String(data.permintaan_khas === undefined || data.permintaan_khas === null ? "" : data.permintaan_khas).trim();
  // Grab/e-hailing tunggu di luar gate utama; tidak pernah memohon masuk kawasan ITU.
  const vehicleEntry = !isRideHailingVehicle_(data.jenis_kenderaan || data.vehicle_type)
    && (data.kenderaan_masuk === true || normalizeText_(data.kenderaan_masuk) === "ya");
  if (text.length > 300) throw new Error("Permintaan khas tidak boleh melebihi 300 aksara.");
  if (vehicleEntry && !text) throw new Error("Nyatakan tujuan kenderaan perlu masuk kawasan ITU.");
  if (vehicleEntry && !String(data.butiran_kenderaan || data.vehicle_detail || "").trim()) {
    throw new Error("No. plat diperlukan jika kenderaan perlu masuk kawasan ITU.");
  }
  return {
    permintaan_khas: text,
    kenderaan_masuk: vehicleEntry ? "Ya" : "",
    permintaan_status: text ? SPECIAL_REQUEST_STATUS.pending : ""
  };
}

function specialRequestTelegramLines_(record) {
  const text = String(record && record.permintaan_khas || "").trim();
  if (!text) return [];
  const labels = {};
  labels[SPECIAL_REQUEST_STATUS.approved] = "✅ DIBENARKAN";
  labels[SPECIAL_REQUEST_STATUS.denied] = "❌ TIDAK DIBENARKAN";
  const lines = ["⭐ Permintaan Khas: " + text];
  if (normalizeText_(record.kenderaan_masuk) === "ya") lines.push("🚗 Kenderaan perlu masuk ITU: Ya");
  lines.push("Status Permintaan: " + (labels[record.permintaan_status] || "Menunggu keputusan Warden"));
  return lines;
}

function submitRequest(payload) {
  const studentId = payload.student_id;
  const noMatrik = payload.no_matrik;
  let requestType = payload.jenis_permohonan;
  const now = new Date();

if (!studentId || !noMatrik) {
  throw new Error("student_id dan no_matrik diperlukan.");
}

  const submissionConfig = resolveSubmissionOutingTypeConfigV200_(requestType);
  if (submissionConfig) {
    payload = validateConfigDrivenSubmissionV200_(payload, submissionConfig, now);
    requestType = submissionConfig.type_code;
  } else {
    if (
      requestType !== REQUEST_TYPE.normal &&
      requestType !== REQUEST_TYPE.weekend &&
      requestType !== REQUEST_TYPE.emergency &&
      requestType !== REQUEST_TYPE.overnight &&
      requestType !== REQUEST_TYPE.semester
    ) {
      throw new Error("Jenis permohonan tidak sah.");
    }

    if (requestType === REQUEST_TYPE.normal && !isOutingBiasaOpen_(now)) {
      throw new Error("Outing Biasa hanya dibuka Selasa/Rabu selepas 5:00 PM.");
    }

    if (requestType === REQUEST_TYPE.emergency && !normalizeText_(payload.sebab_kecemasan)) {
      throw new Error("Sebab kecemasan diperlukan.");
    }

    if (requestType === REQUEST_TYPE.weekend) {
      const weekendDateKey = normalizeDateKey_(payload.tarikh);
      const weekendReturnDateKey = normalizeDateKey_(payload.tarikh_balik);
      const weekendReturnTime = String(payload.masa_balik_dijangka || "").trim();

      if (!weekendDateKey) {
        throw new Error("Tarikh Outing Sabtu / Ahad diperlukan.");
      }

      const weekendDate = new Date(weekendDateKey + "T12:00:00+08:00");
      const weekendDay = weekendDate.getDay();

      if (weekendDay !== 0 && weekendDay !== 6) {
        throw new Error("Tarikh Outing Sabtu / Ahad mestilah pada hari Sabtu atau Ahad.");
      }

      if (weekendReturnDateKey !== weekendDateKey) {
        throw new Error("Outing Sabtu / Ahad mesti pulang pada hari yang sama.");
      }

      if (weekendReturnTime !== "22:00") {
        throw new Error("Masa wajib pulang untuk Outing Sabtu / Ahad ialah 10:00 malam.");
      }
    }

    if (requestType === REQUEST_TYPE.overnight) {
      validateOvernightRequest_(payload, now);
    }

    if (requestType === REQUEST_TYPE.semester) {
      validateSemesterRequest_(payload, now);
    }
  }

  const student = findStudentByIdAndMatric_(studentId, noMatrik);

  if (!student || !isActive_(student.status)) {
    throw new Error("Pelajar tidak dijumpai atau tidak aktif.");
  }

  assertNotSekatan_(student, requestType);
  assertNotHukumanSlot_(student, requestType, payload);
  const specialRequest = normalizeSpecialRequestV251_(payload);

const requiresWardenApproval = !submissionConfig || submissionConfig.require_warden_approval;
const computedInitialStatus = validateInitialRequestStatus_(
  requiresWardenApproval ? STATUS.pending : STATUS.approved
);

const requestDate = submissionConfig
  ? normalizeDateKey_(payload.tarikh) || formatDate_(now)
  : (
    requestType === REQUEST_TYPE.semester ||
    requestType === REQUEST_TYPE.weekend
  )
    ? normalizeDateKey_(payload.tarikh) || formatDate_(now)
    : formatDate_(now);

const record = withScriptLock_(function () {
  const requestSheet = getSheet_(SHEETS.requests);
  const requestRows = getRowsAsObjects_(requestSheet);

  if (hasActiveRequestForStudent_(student, requestRows)) {
    throw new Error("Anda masih mempunyai permohonan aktif. Sila selesaikan permohonan sedia ada dahulu.");
  }

  const requestId = createRequestId_(now);
  const requestRecord = {
    request_id: requestId,
  tarikh: requestDate,
  hari: (
    submissionConfig ||
    requestType === REQUEST_TYPE.semester ||
    requestType === REQUEST_TYPE.weekend
  )
    ? getDayNameFromDateKey_(requestDate)
    : getDayName_(now),
  jenis_permohonan: requestType,
    student_id: String(student.student_id || ""),
    no_matrik: String(student.no_matrik || ""),
    nama: student.nama,
    student_email: student.email || "",
    kelas: student.kelas || "",
    tujuan: payload.tujuan || payload.purpose || "",
    lokasi: payload.lokasi || payload.location || "",
    jenis_kenderaan: payload.jenis_kenderaan || payload.vehicle_type || "",
    butiran_kenderaan: payload.butiran_kenderaan || payload.vehicle_detail || "",
    sebab_kecemasan: payload.sebab_kecemasan || "",
    telefon_waris: guardianPhoneCellValue_(payload.telefon_waris),
    hubungan_waris: payload.hubungan_waris || "",
    catatan_kecemasan: payload.catatan_kecemasan || "",
    masa_mohon: now_(),
    status: computedInitialStatus,
    warden_approve_by: requiresWardenApproval ? "" : "AUTO_CONFIG_V2",
    masa_approve: requiresWardenApproval ? "" : now_(),
    masa_keluar: "",
    guard_keluar_by: "",
    masa_masuk: "",
    guard_masuk_by: "",
    lewat: "",
    selfie_whatsapp: "",
    selfie_status: submissionConfig && !submissionConfig.require_selfie ? "TIDAK_DIPERLUKAN" : "",
    selfie_file_id: "",
    selfie_url: "",
    masa_selfie: "",
    selfie_telegram_message_id: "",
    catatan: payload.catatan || "",
    tarikh_balik: payload.tarikh_balik || "",
    hari_balik: payload.hari_balik || getDayNameFromDateKey_(payload.tarikh_balik),
    masa_balik_dijangka: payload.masa_balik_dijangka || "",
    masa_keluar_dirancang: submissionConfig ? (payload.masa_keluar_dirancang || "") : "",
    lokasi_lat: submissionConfig ? (payload.lokasi_lat || "") : "",
    lokasi_lng: submissionConfig ? (payload.lokasi_lng || "") : "",
    permintaan_khas: specialRequest.permintaan_khas,
    kenderaan_masuk: specialRequest.kenderaan_masuk,
    permintaan_status: specialRequest.permintaan_status
  };

  appendObjectRow_(requestSheet, HEADERS.OUTING_REQUESTS, requestRecord);
  SpreadsheetApp.flush();
  const persisted = findRowByRequestId_(requestId);
  if (!persisted || String(persisted.record.status || "").trim() !== computedInitialStatus) {
    throw new Error("Status awal permohonan gagal disimpan. Permohonan tidak boleh diteruskan.");
  }
  invalidateOperationalRecordsCache_();
  return persisted.record;
}, "Permohonan sedang diproses. Sila cuba sebentar lagi.");
  const requestId = record.request_id;
  const auditDetails = {
    student_name: student.nama || "",
    no_matrik: String(student.no_matrik || ""),
    jenis_permohonan: requestType
  };
  if (submissionConfig) {
    auditDetails.config_version = submissionConfig.config_version;
    auditDetails.require_warden_approval = submissionConfig.require_warden_approval;
    auditDetails.require_selfie = submissionConfig.require_selfie;
  }
  appendAuditLog("SUBMIT_REQUEST", requestId, "Student", student.nama, JSON.stringify(auditDetails));
  if (submissionConfig && !requiresWardenApproval) {
    appendAuditLog("AUTO_APPROVE_REQUEST", requestId, "System", "AUTO_CONFIG_V2", JSON.stringify({
      student_name: student.nama || "",
      no_matrik: String(student.no_matrik || ""),
      jenis_permohonan: requestType,
      config_version: submissionConfig.config_version,
      reason: "require_warden_approval=false"
    }));
  }
  sendTelegramMessage_(buildTelegramSubmitMessage_(record));

  return record;
}

function validateStudentCancellationReason_(value) {
  const reason = String(value === undefined || value === null ? "" : value).trim();
  if (reason.length < 5) {
    throw new Error("Sebab Batal Permohonan mesti sekurang-kurangnya 5 aksara.");
  }
  if (reason.length > 500) {
    throw new Error("Sebab Batal Permohonan tidak boleh melebihi 500 aksara.");
  }
  return reason;
}

function cancelStudentRequest(payload) {
  const data = payload || {};
  const requestId = String(data.request_id || "").trim();
  const studentId = String(data.student_id || data.id || "").trim();
  const noMatrik = String(data.no_matrik || data.matric || "").trim();
  const reason = validateStudentCancellationReason_(data.sebab_batal_pelajar || data.reason);

  if (!requestId || !studentId || !noMatrik) {
    throw new Error("request_id, student_id dan no_matrik diperlukan.");
  }

  const student = findActiveStudent_(studentId, noMatrik);
  if (!student) {
    throw new Error("Akses sesi pelajar tidak sah.");
  }

  const transition = withScriptLock_(function () {
    const requestSheet = getSheet_(SHEETS.requests);
    ensureHeaders_(requestSheet, HEADERS.OUTING_REQUESTS);
    const found = findRowByRequestId_(requestId);
    if (!found) {
      throw new Error("Permohonan tidak dijumpai.");
    }

    const ownsRequest = normalizeText_(found.record.student_id) === normalizeText_(student.student_id) &&
      normalizeText_(found.record.no_matrik) === normalizeText_(student.no_matrik);
    if (!ownsRequest) {
      throw new Error("Anda tidak dibenarkan membatalkan permohonan pelajar lain.");
    }

    const currentStatus = String(found.record.status || "").trim().toUpperCase();
    if (currentStatus !== STATUS.pending && currentStatus !== STATUS.approved) {
      throw new Error("Permohonan ini tidak lagi boleh dibatalkan kerana statusnya telah berubah.");
    }

    const cancelledAt = now_();
    updateRowByHeaders_(found.sheet, found.rowNumber, {
      status: STATUS.studentCancelled,
      sebab_batal_pelajar: reason,
      masa_batal_pelajar: cancelledAt,
      dibatalkan_oleh: "PELAJAR"
    });
    SpreadsheetApp.flush();
    return {
      previousStatus: currentStatus,
      record: Object.assign({}, found.record, {
        status: STATUS.studentCancelled,
        sebab_batal_pelajar: reason,
        masa_batal_pelajar: cancelledAt,
        dibatalkan_oleh: "PELAJAR"
      })
    };
  }, "Permohonan sedang dikemas kini. Sila cuba sebentar lagi.");

  if (typeof invalidateOperationalRecordsCache_ === "function") {
    invalidateOperationalRecordsCache_();
  }
  appendAuditLog("CANCEL_STUDENT_REQUEST", requestId, "Student", student.nama, JSON.stringify({
    student_name: student.nama || "",
    no_matrik: student.no_matrik || "",
    jenis_permohonan: transition.record.jenis_permohonan || "",
    status_sebelum: transition.previousStatus,
    sebab_batal_pelajar: reason
  }));

  try {
    const telegramSent = sendTelegramMessage_(
      buildTelegramStudentCancellationMessage_(transition.record, transition.previousStatus)
    );
    if (!telegramSent && typeof console !== "undefined" && console && typeof console.warn === "function") {
      console.warn("CANCEL_STUDENT_REQUEST Telegram notification failed.");
    }
  } catch (telegramError) {
    if (typeof console !== "undefined" && console && typeof console.warn === "function") {
      console.warn("CANCEL_STUDENT_REQUEST Telegram notification failed.", telegramError);
    }
  }
  return transition.record;
}

function mirrorOutingRequestFromD1(payload) {
  const data = payload || {};
  const providedSecret = String(data.mirror_secret || "");
  const expectedSecret = String(
    PropertiesService.getScriptProperties().getProperty("D1_MIRROR_SECRET") || ""
  );

  if (!expectedSecret || !providedSecret || providedSecret !== expectedSecret) {
    throw new Error("Unauthorized mirror request.");
  }

  const source = data.record;
  if (!source || typeof source !== "object" || Array.isArray(source)) {
    throw new Error("Mirror record tidak sah.");
  }

  const requestId = String(source.request_id || "").trim();
  if (!requestId) {
    throw new Error("request_id diperlukan untuk mirror.");
  }

  const missingFields = HEADERS.OUTING_REQUESTS.filter(function (field) {
    return !Object.prototype.hasOwnProperty.call(source, field);
  });

  if (missingFields.length) {
    throw new Error(
      "Snapshot D1 tidak lengkap: " + missingFields.join(", ")
    );
  }

  const snapshot = {};
  HEADERS.OUTING_REQUESTS.forEach(function (field) {
    snapshot[field] = source[field] === null || source[field] === undefined
      ? ""
      : source[field];
  });

  return withScriptLock_(function () {
    const sheet = getSheet_(SHEETS.requests);
    ensureHeaders_(sheet, HEADERS.OUTING_REQUESTS);

    const existing = findRowByRequestId_(requestId);
    let mode = "insert";

    if (existing) {
      updateRowByHeaders_(existing.sheet, existing.rowNumber, snapshot);
      mode = "update";
    } else {
      appendObjectRow_(sheet, HEADERS.OUTING_REQUESTS, snapshot);
    }

    SpreadsheetApp.flush();
    invalidateOperationalRecordsCache_();

    return {
      mirrored: true,
      request_id: requestId,
      mode: mode
    };
  });
}
function getDepartureConfirmationAuditState_(requestId, auditRows) {
  return getDepartureConfirmationAuditStateFromMap_(
    requestId,
    buildDepartureConfirmationAuditStateMap_(auditRows)
  );
}

function createEmptyDepartureConfirmationAuditState_() {
  return { requested: false, requested_at: "", completed: false, completed_at: "" };
}

function buildDepartureConfirmationAuditStateMap_(auditRows) {
  const departureAuditStateByRequest = new Map();
  (auditRows || []).forEach(function (row) {
    const action = String(row && row.action || "").trim();
    if (action !== DEPARTURE_CONFIRMATION_AUDIT.requested &&
        action !== DEPARTURE_CONFIRMATION_AUDIT.wardenCheckout) {
      return;
    }
    const requestId = String(row && row.request_id || "").trim();
    let state = departureAuditStateByRequest.get(requestId);
    if (!state) {
      state = createEmptyDepartureConfirmationAuditState_();
      departureAuditStateByRequest.set(requestId, state);
    }
    if (action === DEPARTURE_CONFIRMATION_AUDIT.requested && !state.requested) {
      state.requested = true;
      state.requested_at = row.timestamp || "";
    }
    if (action === DEPARTURE_CONFIRMATION_AUDIT.wardenCheckout) {
      state.completed = true;
      state.completed_at = row.timestamp || "";
    }
  });
  return departureAuditStateByRequest;
}

function getDepartureConfirmationAuditStateFromMap_(requestId, departureAuditStateByRequest) {
  return departureAuditStateByRequest.get(String(requestId || "").trim()) ||
    createEmptyDepartureConfirmationAuditState_();
}

function addDepartureConfirmationProjection_(rows) {
  let auditRows = [];
  try {
    auditRows = getRowsAsObjects_(getSheet_(SHEETS.audit));
  } catch (error) {
    auditRows = [];
  }
  const departureAuditStateByRequest = buildDepartureConfirmationAuditStateMap_(auditRows);
  const featureEnabled = isNoGuardDepartureEnabled_();
  return (rows || []).map(function (row) {
    const auditState = getDepartureConfirmationAuditStateFromMap_(row.request_id, departureAuditStateByRequest);
    const pending = String(row.status || "").trim() === STATUS.approved && auditState.requested && !auditState.completed;
    return Object.assign({}, row, {
      departure_confirmation_pending: pending,
      departure_confirmation_requested_at: pending ? auditState.requested_at : "",
      no_guard_departure_enabled: featureEnabled
    });
  });
}

function getStudentLoginDirectory() {
  if (!isStudentGroupConfigEnabledV240_()) {
    return getCachedOrLoad_(
      "studentLoginDirectoryV240",
      SCRIPT_CACHE.ttl.students,
      (value) => isCachedStudentLoginDirectoryV240_(value) && value.mode === "legacy",
      () => buildLegacyStudentLoginDirectoryV240_(false)
    );
  }

  try {
    const readiness = assessStudentGroupConfigReadinessV240_();
    if (readiness.ready_for_dynamic_login !== true) {
      return buildLegacyStudentLoginDirectoryV240_(true);
    }
    return getCachedOrLoad_(
      "studentLoginDirectoryV240",
      SCRIPT_CACHE.ttl.students,
      (value) => isCachedStudentLoginDirectoryV240_(value) && value.mode === "dynamic",
      buildDynamicStudentLoginDirectoryV240_
    );
  } catch (error) {
    return buildLegacyStudentLoginDirectoryV240_(true);
  }
}

function buildLegacyStudentLoginDirectoryV240_(fallback) {
  const buckets = { A2: [], A3: [], LI: [] };
  getStudents().forEach((student) => {
    const code = String(student.kelas || "").trim().toUpperCase();
    if (buckets[code]) buckets[code].push(toPublicStudentLoginEntryV240_(student));
  });
  const groups = ["A2", "A3"].map((code) => ({ key: code, label: code, students: sortStudentLoginEntriesV240_(buckets[code]) }));
  if (buckets.LI.length) groups.push({ key: "LI", label: "LI", students: sortStudentLoginEntriesV240_(buckets.LI) });
  const result = { mode: "legacy", groups: groups };
  if (fallback === true) result.fallback = true;
  return result;
}

function buildDynamicStudentLoginDirectoryV240_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const groupRows = getRowsAsObjects_(getExistingStudentConfigSheetV240_(SHEETS.studentGroups))
    .map(normalizeAdminStudentGroupRecordV240_)
    .filter((group) => group.active === true)
    .sort(compareStudentLoginConfigV240_("group_code"));
  const institutionRows = getRowsAsObjects_(getExistingStudentConfigSheetV240_(SHEETS.liInstitutions))
    .map(normalizeAdminLiInstitutionRecordV240_)
    .filter((institution) => institution.active === true)
    .sort(compareStudentLoginConfigV240_("institution_code"));
  const students = getRowsAsObjects_(getExistingStudentConfigSheetV240_(SHEETS.students))
    .filter((student) => isActive_(student.status));
  const groups = [];

  groupRows.forEach((group) => {
    const groupStudents = students.filter((student) => (
      String(student.kelas || "").trim().toUpperCase() === group.group_code
    ));
    if (!group.institution_required) {
      if (groupStudents.length) {
        groups.push({
          key: "GROUP:" + group.group_code,
          label: group.display_name,
          students: sortStudentLoginEntriesV240_(groupStudents.map(toPublicStudentLoginEntryV240_))
        });
      }
      return;
    }

    institutionRows.forEach((institution) => {
      const institutionStudents = groupStudents.filter((student) => (
        String(student.institution_code || "").trim().toUpperCase() === institution.institution_code
      ));
      if (!institutionStudents.length) return;
      groups.push({
        key: "GROUP:" + group.group_code + ":" + institution.institution_code,
        label: group.display_name + " " + institution.display_name,
        students: sortStudentLoginEntriesV240_(institutionStudents.map(toPublicStudentLoginEntryV240_))
      });
    });
  });

  return { mode: "dynamic", groups: groups };
}

function compareStudentLoginConfigV240_(codeField) {
  return function (left, right) {
    const sortDifference = Number(left.sort_order || 0) - Number(right.sort_order || 0);
    if (sortDifference !== 0) return sortDifference;
    return String(left[codeField] || "").localeCompare(String(right[codeField] || ""));
  };
}

function toPublicStudentLoginEntryV240_(student) {
  return {
    student_id: String(student.student_id || "").trim(),
    nama: String(student.nama || "").trim()
  };
}

function sortStudentLoginEntriesV240_(students) {
  return (students || []).filter((student) => student.student_id && student.nama).sort((left, right) => {
    const nameDifference = left.nama.localeCompare(right.nama);
    return nameDifference !== 0 ? nameDifference : left.student_id.localeCompare(right.student_id);
  });
}

function appendEOutingWardenLink_(message) {
  return [
    String(message || "").trim(),
    "",
    "🔗 Buka eOuting Warden/HEP:",
    EOUTING_APP_URL
  ].join("\n");
}

function buildTelegramDepartureConfirmationRequestMessage_(record, requestedAt) {
  return appendEOutingWardenLink_([
    "🚪 PENGESAHAN KELUAR TANPA GUARD",
    "",
    "Pelajar: " + safeTelegramCaptionValue_(record && record.nama),
    "Jenis: " + safeTelegramCaptionValue_(requestTypeLabel_(record && record.jenis_permohonan)),
    "Lokasi: " + safeTelegramCaptionValue_(record && record.lokasi),
    "Masa Mohon: " + formatTelegramDateTime_(requestedAt),
    "",
    "Pelajar sedang menunggu pengesahan keluar oleh Warden."
  ].join("\n"));
}

function buildTelegramWardenRemoteCheckoutMessage_(record, wardenName) {
  return appendEOutingWardenLink_([
    "✅ PENGESAHAN KELUAR OLEH WARDEN",
    "",
    "Pelajar: " + safeTelegramCaptionValue_(record && record.nama),
    "Jenis: " + safeTelegramCaptionValue_(requestTypeLabel_(record && record.jenis_permohonan)),
    "Lokasi: " + safeTelegramCaptionValue_(record && record.lokasi),
    "Disahkan Oleh: " + safeTelegramCaptionValue_(wardenName),
    "Masa Keluar: " + formatTelegramDateTime_(record && record.masa_keluar),
    "",
    "Status pelajar kini: KELUAR"
  ].join("\n"));
}

function requestDepartureConfirmation(payload) {
  const data = payload || {};
  const requestId = String(data.request_id || "").trim();
  const studentId = String(data.student_id || data.id || "").trim();
  const noMatrik = String(data.no_matrik || data.matric || "").trim();
  if (!requestId || !studentId || !noMatrik) {
    throw new Error("request_id, student_id dan no_matrik diperlukan.");
  }

  const student = findActiveStudent_(studentId, noMatrik);
  if (!student) throw new Error("Akses sesi pelajar tidak sah.");
  if (!isNoGuardDepartureEnabled_()) {
    throw new Error("Fallback pengesahan keluar tanpa Guard dinyahaktifkan oleh Admin.");
  }

  const result = withScriptLock_(function () {
    const found = findRowByRequestId_(requestId);
    if (!found) throw new Error("Permohonan tidak dijumpai.");
    const ownsRequest = normalizeText_(found.record.student_id) === normalizeText_(student.student_id) &&
      normalizeText_(found.record.no_matrik) === normalizeText_(student.no_matrik);
    if (!ownsRequest) throw new Error("Anda tidak dibenarkan memohon pengesahan untuk pelajar lain.");
    if (String(found.record.status || "").trim() !== STATUS.approved) {
      throw new Error("Hanya permohonan yang telah diluluskan Warden boleh memohon pengesahan keluar.");
    }

    const auditState = getDepartureConfirmationAuditState_(requestId, getRowsAsObjects_(getSheet_(SHEETS.audit)));
    if (auditState.completed) throw new Error("Pengesahan keluar Warden telah selesai.");
    let telegramMessage = "";
    if (!auditState.requested) {
      const auditRecord = appendAuditLog(
        DEPARTURE_CONFIRMATION_AUDIT.requested,
        requestId,
        "Student",
        student.nama,
        JSON.stringify({
          student_name: student.nama || "",
          no_matrik: student.no_matrik || "",
          jenis_permohonan: found.record.jenis_permohonan || "",
          mode: "REMOTE_NO_GUARD"
        })
      );
      if (!auditRecord) throw new Error("Permohonan pengesahan keluar gagal direkodkan.");
      SpreadsheetApp.flush();
      auditState.requested = true;
      auditState.requested_at = auditRecord.timestamp || "";
      telegramMessage = buildTelegramDepartureConfirmationRequestMessage_(found.record, auditState.requested_at);
    }
    return {
      record: Object.assign({}, found.record, {
        departure_confirmation_pending: true,
        departure_confirmation_requested_at: auditState.requested_at
      }),
      telegram_message: telegramMessage
    };
  }, "Permohonan pengesahan keluar sedang diproses. Sila cuba sebentar lagi.");

  if (result.telegram_message) {
    try {
      if (sendTelegramMessage_(result.telegram_message) !== true &&
          typeof console !== "undefined" && console && typeof console.warn === "function") {
        console.warn("DEPARTURE_CONFIRMATION_REQUESTED Telegram notification failed.");
      }
    } catch (telegramError) {
      if (typeof console !== "undefined" && console && typeof console.warn === "function") {
        console.warn("DEPARTURE_CONFIRMATION_REQUESTED Telegram notification failed.");
      }
    }
  }
  return result.record;
}

function confirmWardenRemoteCheckout(payload) {
  const data = payload || {};
  const requestId = String(data.request_id || "").trim();
  const wardenName = String(data.warden_name || data.nama_warden || data.user_name || "").trim();
  const pin = String(data.pin === undefined || data.pin === null ? "" : data.pin).trim();
  if (!requestId || !wardenName || !pin) {
    throw new Error("request_id, nama warden dan PIN diperlukan.");
  }

  const warden = findActiveWarden_(wardenName, pin);
  if (!warden) throw new Error("Warden tidak dijumpai atau tidak aktif.");
  if (!isNoGuardDepartureEnabled_()) {
    throw new Error("Fallback pengesahan keluar tanpa Guard dinyahaktifkan oleh Admin.");
  }
  const wardenRole = deriveWardenStaffRole(warden);

  const result = withScriptLock_(function () {
    const found = findRowByRequestId_(requestId);
    if (!found) throw new Error("Permohonan tidak dijumpai.");
    const auditState = getDepartureConfirmationAuditState_(requestId, getRowsAsObjects_(getSheet_(SHEETS.audit)));
    if (auditState.completed && String(found.record.status || "").trim() === STATUS.out) {
      return { record: found.record, alreadyConfirmed: true };
    }
    if (String(found.record.status || "").trim() !== STATUS.approved) {
      throw new Error("Permohonan ini sudah tidak menunggu pengesahan keluar Warden.");
    }
    if (!auditState.requested || auditState.completed) {
      throw new Error("Tiada permohonan pengesahan keluar yang belum selesai.");
    }

    const checkoutAt = now_();
    updateRowByHeaders_(found.sheet, found.rowNumber, { status: STATUS.out, masa_keluar: checkoutAt });
    SpreadsheetApp.flush();
    const auditRecord = appendAuditLog(
      DEPARTURE_CONFIRMATION_AUDIT.wardenCheckout,
      requestId,
      wardenRole === "HEP" ? "HEP" : "Warden",
      warden.nama_warden,
      JSON.stringify({
        student_name: found.record.nama || "",
        no_matrik: found.record.no_matrik || "",
        jenis_permohonan: found.record.jenis_permohonan || "",
        actor_role: wardenRole,
        mode: "REMOTE_NO_GUARD",
        masa_keluar: checkoutAt
      })
    );
    if (!auditRecord) throw new Error("Pengesahan keluar berlaku tetapi audit gagal direkodkan. Sila hubungi Admin.");
    SpreadsheetApp.flush();
    const updatedRecord = Object.assign({}, found.record, { status: STATUS.out, masa_keluar: checkoutAt });
    return {
      record: updatedRecord,
      alreadyConfirmed: false,
      telegram_message: buildTelegramWardenRemoteCheckoutMessage_(updatedRecord, warden.nama_warden)
    };
  }, "Pengesahan keluar sedang diproses. Sila cuba sebentar lagi.");

  invalidateOperationalRecordsCache_();
  if (!result.alreadyConfirmed && result.telegram_message) {
    try {
      if (sendTelegramMessage_(result.telegram_message) !== true &&
          typeof console !== "undefined" && console && typeof console.warn === "function") {
        console.warn("WARDEN_REMOTE_CHECKOUT Telegram notification failed.");
      }
    } catch (telegramError) {
      if (typeof console !== "undefined" && console && typeof console.warn === "function") {
        console.warn("WARDEN_REMOTE_CHECKOUT Telegram notification failed.");
      }
    }
  }
  return result.alreadyConfirmed
    ? Object.assign({}, result.record, { message: "Rekod sudah disahkan keluar oleh Warden." })
    : result.record;
}

function approveRequest(payload) {
  const requestId = String(payload.request_id || "").trim();
  const wardenName = String(payload.warden_name || payload.nama_warden || payload.user_name || "").trim();
  const pin = String(payload.pin === undefined || payload.pin === null ? "" : payload.pin).trim();

  if (!requestId || !wardenName || !pin) {
    throw new Error("request_id, nama warden dan PIN diperlukan.");
  }

  const warden = findActiveWarden_(wardenName, pin);
  if (!warden) {
    throw new Error("Warden tidak dijumpai atau tidak aktif.");
  }
  const wardenStaffRole = deriveWardenStaffRole(warden);

  const transition = withScriptLock_(function () {
    const authoritative = findRowByRequestId_(requestId);
    if (!authoritative) throw new Error("Permohonan tidak dijumpai.");
    if (authoritative.record.status !== STATUS.pending) {
      throw new Error("Hanya permohonan MENUNGGU_KELULUSAN boleh diluluskan.");
    }
    const approvedAt = now_();
    const updates = {
      status: STATUS.approved,
      warden_approve_by: warden.nama_warden,
      masa_approve: approvedAt
    };
    // Kelulusan outing tidak meluluskan permintaan khas secara automatik.
    if (hasCellValue_(authoritative.record.permintaan_khas) && typeof payload.permintaan_dibenarkan === "boolean") {
      updates.permintaan_status = payload.permintaan_dibenarkan ? SPECIAL_REQUEST_STATUS.approved : SPECIAL_REQUEST_STATUS.denied;
    }
    updateRowByHeaders_(authoritative.sheet, authoritative.rowNumber, updates);
    SpreadsheetApp.flush();
    return { found: authoritative, approvedAt: approvedAt, permintaanStatus: updates.permintaan_status || authoritative.record.permintaan_status || "" };
  }, "Permohonan sedang dikemas kini. Sila cuba sebentar lagi.");
  const found = transition.found;

  invalidateOperationalRecordsCache_();
  const approvalAudit = {
    student_name: found.record.nama || "",
    no_matrik: found.record.no_matrik || "",
    jenis_permohonan: found.record.jenis_permohonan || ""
  };
  if (transition.permintaanStatus) approvalAudit.permintaan_status = transition.permintaanStatus;
  appendAuditLog("APPROVE_REQUEST", requestId, wardenStaffRole === "HEP" ? "HEP" : "Warden", warden.nama_warden, JSON.stringify(approvalAudit));
  const updatedRecord = Object.assign({}, found.record, {
    permintaan_status: transition.permintaanStatus,
    status: STATUS.approved,
    warden_approve_by: warden.nama_warden,
    masa_approve: transition.approvedAt,
    warden_approve_role: wardenStaffRole
  });
  sendTelegramMessage_(buildTelegramStatusMessage_(telegramTitle_("✅", "Permohonan " + wardenApprovalStatusLabel_(updatedRecord), updatedRecord), updatedRecord));
  return updatedRecord;
}

function rejectRequest(payload) {
  const requestId = String(payload.request_id || "").trim();
  const wardenName = String(payload.warden_name || payload.nama_warden || payload.user_name || "").trim();
  const pin = String(payload.pin === undefined || payload.pin === null ? "" : payload.pin).trim();

  if (!requestId || !wardenName || !pin) {
    throw new Error("request_id, nama warden dan PIN diperlukan.");
  }

  const warden = findActiveWarden_(wardenName, pin);
  if (!warden) {
    throw new Error("Warden tidak dijumpai atau tidak aktif.");
  }

  const transition = withScriptLock_(function () {
    const authoritative = findRowByRequestId_(requestId);
    if (!authoritative) throw new Error("Permohonan tidak dijumpai.");
    if (authoritative.record.status !== STATUS.pending) {
      throw new Error("Hanya permohonan MENUNGGU_KELULUSAN boleh ditolak.");
    }
    const rejectedAt = now_();
    const rejectionNote = String(payload.catatan || authoritative.record.catatan || "").trim().slice(0, 300);
    updateRowByHeaders_(authoritative.sheet, authoritative.rowNumber, {
      status: STATUS.rejected,
      warden_approve_by: warden.nama_warden,
      masa_approve: rejectedAt,
      catatan: rejectionNote
    });
    SpreadsheetApp.flush();
    return { found: authoritative, rejectedAt: rejectedAt, rejectionNote: rejectionNote };
  }, "Permohonan sedang dikemas kini. Sila cuba sebentar lagi.");
  const found = transition.found;
  invalidateOperationalRecordsCache_();

  appendAuditLog("REJECT_REQUEST", requestId, "Warden", warden.nama_warden, JSON.stringify({
    student_name: found.record.nama || "",
    no_matrik: found.record.no_matrik || "",
    jenis_permohonan: found.record.jenis_permohonan || "",
    catatan: payload.catatan || ""
  }));
  const updatedRecord = Object.assign({}, found.record, {
    status: STATUS.rejected,
    warden_approve_by: warden.nama_warden,
    masa_approve: transition.rejectedAt,
    catatan: transition.rejectionNote
  });
  sendTelegramMessage_(buildTelegramStatusMessage_(telegramTitle_("❌", "Permohonan Ditolak Warden", updatedRecord), updatedRecord));
  return updatedRecord;
}

function confirmOut(payload) {
  const requestId = String(payload.request_id || "").trim();
  const guardName = String(payload.guard_name || payload.nama_guard || payload.user_name || "").trim();
  const pin = String(payload.pin === undefined || payload.pin === null ? "" : payload.pin).trim();
  const now = new Date();

  if (!requestId || !guardName || !pin) {
    throw new Error("request_id, nama guard dan PIN diperlukan.");
  }

  const guard = findActiveGuard_(guardName, pin);
  if (!guard) {
    throw new Error("Guard tidak dijumpai atau tidak aktif.");
  }

  const transition = withScriptLock_(function () {
    const found = findRowByRequestId_(requestId);
    if (!found) throw new Error("Permohonan tidak dijumpai.");
    if (hasCellValue_(found.record.masa_keluar)) {
      return { found: found, alreadyConfirmed: true };
    }
    if (found.record.status !== STATUS.approved) {
      throw new Error("Guard hanya boleh sahkan keluar selepas warden meluluskan permohonan.");
    }
    const departureConfig = resolveSubmissionOutingTypeConfigV200_(found.record.jenis_permohonan);
    if (departureConfig) validateGuardDepartureV220_(found.record, departureConfig, now);
    const departureAt = now_();
    updateRowByHeaders_(found.sheet, found.rowNumber, {
      status: STATUS.out,
      masa_keluar: departureAt,
      guard_keluar_by: guard.nama_guard
    });
    SpreadsheetApp.flush();
    return { found: found, alreadyConfirmed: false, departureAt: departureAt };
  }, "Permohonan sedang dikemas kini. Sila cuba sebentar lagi.");
  const found = transition.found;
  if (transition.alreadyConfirmed) {
    return Object.assign({}, found.record, { message: "Rekod sudah disahkan keluar." });
  }

  invalidateOperationalRecordsCache_();
  appendAuditLog("CONFIRM_OUT", requestId, "Guard", guard.nama_guard, JSON.stringify({
    student_name: found.record.nama || "",
    no_matrik: found.record.no_matrik || "",
    jenis_permohonan: found.record.jenis_permohonan || ""
  }));
  const updatedRecord = Object.assign({}, found.record, {
    status: STATUS.out,
    masa_keluar: transition.departureAt,
    guard_keluar_by: guard.nama_guard
  });
  sendTelegramMessage_(buildTelegramStatusMessage_(telegramTitle_("🚪", "Pelajar Disahkan Keluar", updatedRecord), updatedRecord));
  return updatedRecord;
}

function confirmIn(payload) {
  const requestId = String(payload.request_id || "").trim();
  const guardName = String(payload.guard_name || payload.nama_guard || payload.user_name || "").trim();
  const pin = String(payload.pin === undefined || payload.pin === null ? "" : payload.pin).trim();
  const now = new Date();

  if (!requestId || !guardName || !pin) {
    throw new Error("request_id, nama guard dan PIN diperlukan.");
  }

  const guard = findActiveGuard_(guardName, pin);
  if (!guard) {
    throw new Error("Guard tidak dijumpai atau tidak aktif.");
  }

  const transition = withScriptLock_(function () {
    const found = findRowByRequestId_(requestId);
    if (!found) {
      throw new Error("Permohonan tidak dijumpai.");
    }
    if (hasCellValue_(found.record.masa_masuk)) {
      return { found: found, alreadyConfirmed: true, late: String(found.record.lewat || "") };
    }
    if (found.record.status !== STATUS.out) {
      throw new Error("Hanya permohonan status KELUAR boleh disahkan masuk.");
    }

    const late = determineHistoricalLateValue_(found.record, now);
    const guardReturnNote = String(payload.catatan || payload.catatan_masuk || "").trim();
    const requiresReturnSelfie = normalizeText_(found.record.selfie_status) !== "tidak_diperlukan";
    const returnedAt = now_();
    const returnSelfieStatus = requiresReturnSelfie ? "BELUM_HANTAR" : "TIDAK_DIPERLUKAN";
    const returnNote = guardReturnNote || found.record.catatan || "";

    updateRowByHeaders_(found.sheet, found.rowNumber, {
      status: STATUS.done,
      masa_masuk: returnedAt,
      guard_masuk_by: guard.nama_guard,
      lewat: late,
      selfie_status: returnSelfieStatus,
      catatan: returnNote
    });
    SpreadsheetApp.flush();
    return {
      found: found,
      alreadyConfirmed: false,
      late: late,
      guardReturnNote: guardReturnNote,
      returnedAt: returnedAt,
      returnSelfieStatus: returnSelfieStatus,
      returnNote: returnNote
    };
  }, "Permohonan sedang dikemas kini. Sila cuba sebentar lagi.");
  const found = transition.found;
  if (transition.alreadyConfirmed) {
    return {
      ...found.record,
      message: "Rekod sudah disahkan masuk."
    };
  }
  invalidateOperationalRecordsCache_();

  appendAuditLog("CONFIRM_IN", requestId, "Guard", guard.nama_guard, JSON.stringify({
    student_name: found.record.nama || "",
    no_matrik: found.record.no_matrik || "",
    jenis_permohonan: found.record.jenis_permohonan || "",
    lewat: transition.late,
    catatan_masuk: transition.guardReturnNote
  }));
  const updatedRecord = Object.assign({}, found.record, {
    status: STATUS.done,
    masa_masuk: transition.returnedAt,
    guard_masuk_by: guard.nama_guard,
    lewat: transition.late,
    selfie_status: transition.returnSelfieStatus,
    catatan: transition.returnNote
  });
  sendTelegramMessage_(buildTelegramStatusMessage_(
    telegramTitle_(transition.late === "Ya" ? "⚠️" : "🏁", transition.late === "Ya" ? "Pelajar Masuk Lewat" : "Pelajar Selesai Outing", updatedRecord),
    updatedRecord
  ));
  return updatedRecord;
}

function submitReturnSelfie(payload) {
  const requestId = String(payload.request_id || "").trim();
  const studentId = String(payload.student_id || "").trim();
  const noMatrik = String(payload.no_matrik || "").trim();
  const mimeType = String(payload.mime_type || "").trim().toLowerCase();
  const imageBase64 = String(payload.image_base64 || "").trim();
  const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];
  const maxBase64Length = 2 * 1024 * 1024;

  if (!requestId) {
    throw new Error("request_id diperlukan.");
  }
  if (!studentId || !noMatrik) {
    throw new Error("student_id dan no_matrik diperlukan.");
  }
  if (allowedMimeTypes.indexOf(mimeType) === -1) {
    throw new Error("Format gambar tidak disokong.");
  }
  if (!imageBase64 ||
      imageBase64.length > maxBase64Length ||
      imageBase64.length % 4 !== 0 ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(imageBase64)) {
    throw new Error("Gambar tidak sah atau terlalu besar.");
  }

  let imageBytes;
  try {
    imageBytes = Utilities.base64Decode(imageBase64);
  } catch (error) {
    throw new Error("Gambar tidak sah atau rosak.");
  }
  if (!imageBytes || !imageBytes.length || imageBytes.length > 1500 * 1024) {
    throw new Error("Gambar tidak sah atau terlalu besar.");
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    throw new Error("Permintaan sedang diproses. Sila cuba sebentar lagi.");
  }

  let driveFile = null;
  let telegramMessageId = "";
  let completed = false;
  try {
    const found = findRowByRequestId_(requestId);
    if (!found) {
      throw new Error("Permohonan tidak dijumpai.");
    }
    const record = found.record;
    const ownsRecord =
      normalizeText_(record.student_id) === normalizeText_(studentId) &&
      normalizeText_(record.no_matrik) === normalizeText_(noMatrik);
    if (!ownsRecord) {
      throw new Error("Anda tidak dibenarkan menghantar bukti untuk rekod ini.");
    }
    if (record.status !== STATUS.done || !hasCellValue_(record.masa_masuk)) {
      throw new Error("Bukti selfie hanya boleh dihantar selepas Guard mengesahkan masuk.");
    }
    if (!isReturnSelfieRequiredForRecordV220_(record)) {
      throw new Error("Bukti selfie tidak diperlukan untuk jenis outing ini.");
    }
    if (normalizeText_(record.selfie_status) === "sudah_hantar" ||
        hasCellValue_(record.selfie_file_id) ||
        hasCellValue_(record.masa_selfie)) {
      throw new Error("Bukti selfie telah dihantar sebelum ini.");
    }

    const properties = PropertiesService.getScriptProperties();
    const folderId = properties.getProperty("SELFIE_FOLDER_ID");
    if (!folderId) {
      throw new Error("Folder bukti selfie belum disediakan. Hubungi pentadbir.");
    }

    let folder;
    try {
      folder = DriveApp.getFolderById(folderId);
      folder.getName();
    } catch (error) {
      throw new Error("Folder bukti selfie tidak dapat diakses. Hubungi pentadbir.");
    }

    const timestamp = now_();
    const fileName = sanitizeFilenamePart_(requestId) + "_" +
      sanitizeFilenamePart_(record.no_matrik) + "_" +
      Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyyMMdd-HHmmss") + ".jpg";
    const sourceBlob = Utilities.newBlob(imageBytes, mimeType, fileName);
    const jpegBlob = mimeType === "image/jpeg"
      ? sourceBlob
      : sourceBlob.getAs(MimeType.JPEG).setName(fileName);
    driveFile = folder.createFile(jpegBlob);

    const telegramResult = sendTelegramPhoto_(jpegBlob, buildReturnSelfieCaption_(record, timestamp));
    if (!telegramResult.ok) {
      driveFile.setTrashed(true);
      driveFile = null;
      throw new Error(telegramResult.error || "Bukti tidak dapat dihantar ke Telegram. Sila cuba lagi.");
    }
    telegramMessageId = String(telegramResult.messageId || "");

    try {
      updateRowByHeaders_(found.sheet, found.rowNumber, {
        selfie_status: "SUDAH_HANTAR",
        selfie_file_id: driveFile.getId(),
        selfie_url: driveFile.getUrl(),
        masa_selfie: timestamp,
        selfie_telegram_message_id: telegramMessageId
      });
      invalidateOperationalRecordsCache_();
      completed = true;
    } catch (error) {
      deleteTelegramMessage_(telegramMessageId);
      telegramMessageId = "";
      driveFile.setTrashed(true);
      driveFile = null;
      throw new Error("Bukti tidak dapat disimpan dengan lengkap. Sila cuba lagi.");
    }

    try {
      appendAuditLog("SUBMIT_RETURN_SELFIE", requestId, "Student", record.nama || "", JSON.stringify({
        no_matrik: String(record.no_matrik || ""),
        jenis_permohonan: record.jenis_permohonan || ""
      }));
    } catch (auditError) {
      if (typeof console !== "undefined" && console && typeof console.warn === "function") {
        console.warn("SUBMIT_RETURN_SELFIE audit log failed.", auditError);
      }
    }
    const updatedRecord = findRowByRequestId_(requestId).record;
    return {
      request_id: updatedRecord.request_id,
      selfie_status: updatedRecord.selfie_status,
      masa_selfie: updatedRecord.masa_selfie
    };
  } catch (error) {
    if (!completed) {
      if (telegramMessageId) {
        deleteTelegramMessage_(telegramMessageId);
      }
      if (driveFile) {
        try {
          driveFile.setTrashed(true);
        } catch (cleanupError) {
          // The original actionable error is returned to the client.
        }
      }
    }
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function isReturnSelfieRequiredForRecordV220_(record) {
  const selfieStatus = normalizeText_(record && record.selfie_status);
  if (selfieStatus === "tidak_diperlukan") {
    return false;
  }
  return true;
}

function setupSelfieProofV170() {
  const sheet = getSheet_(SHEETS.requests);
  const beforeHeaders = sheet.getLastRow() > 0
    ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map((header) => String(header).trim())
    : [];
  const selfieHeaders = [
    "selfie_status",
    "selfie_file_id",
    "selfie_url",
    "masa_selfie",
    "selfie_telegram_message_id"
  ];
  ensureHeaders_(sheet, HEADERS.OUTING_REQUESTS);
  const addedColumns = selfieHeaders.filter((header) => beforeHeaders.indexOf(header) === -1);
  const properties = PropertiesService.getScriptProperties();
  let folderId = properties.getProperty("SELFIE_FOLDER_ID") || "";
  let folderCreated = false;
  let folder;

  if (folderId) {
    try {
      folder = DriveApp.getFolderById(folderId);
      folder.getName();
    } catch (error) {
      folder = null;
    }
  }
  if (!folder) {
    const folders = DriveApp.getFoldersByName("eOuting - Bukti Selfie Pulang");
    if (folders.hasNext()) {
      folder = folders.next();
    } else {
      folder = DriveApp.createFolder("eOuting - Bukti Selfie Pulang");
      folderCreated = true;
    }
    folderId = folder.getId();
    properties.setProperty("SELFIE_FOLDER_ID", folderId);
  }

  return {
    ok: true,
    sheet: SHEETS.requests,
    added_columns: addedColumns,
    folder_id: folderId,
    folder_name: folder.getName(),
    folder_created: folderCreated,
    script_property: "SELFIE_FOLDER_ID"
  };
}

function setupStudentProfilePhotos() {
  const configuredFolderId = "1EpnqLVO8iWHRpF8MuqsyVAN55T7eq5X3";
  const sheet = getSheet_(SHEETS.students);
  const beforeHeaders = sheet.getLastRow() > 0
    ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map((header) => String(header).trim())
    : [];
  ensureHeaders_(sheet, HEADERS.STUDENTS);

  const properties = PropertiesService.getScriptProperties();
  const existingFolderId = String(properties.getProperty("PROFILE_PHOTO_FOLDER_ID") || "").trim();
  if (existingFolderId && existingFolderId !== configuredFolderId) {
    throw new Error("PROFILE_PHOTO_FOLDER_ID sedia ada tidak sepadan dengan folder yang disahkan.");
  }
  const folder = DriveApp.getFolderById(configuredFolderId);
  folder.getName();
  if (!existingFolderId) {
    properties.setProperty("PROFILE_PHOTO_FOLDER_ID", configuredFolderId);
  }

  return {
    ok: true,
    sheet: SHEETS.students,
    added_columns: ["photo_file_id", "photo_updated_at"].filter((header) => beforeHeaders.indexOf(header) === -1),
    folder_id: configuredFolderId,
    folder_name: folder.getName(),
    folder_created: false,
    script_property: "PROFILE_PHOTO_FOLDER_ID"
  };
}

function validateProfilePhotoImage_(payload) {
  const mimeType = String(payload && payload.mime_type || "").trim().toLowerCase();
  const imageBase64 = String(payload && payload.image_base64 || "").trim();
  const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];
  if (allowedMimeTypes.indexOf(mimeType) === -1) {
    throw new Error("Format foto profil tidak disokong.");
  }
  if (!imageBase64 || imageBase64.length > 1100 * 1024 || imageBase64.length % 4 !== 0 ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(imageBase64)) {
    throw new Error("Foto profil tidak sah atau terlalu besar.");
  }
  let bytes;
  try {
    bytes = Utilities.base64Decode(imageBase64);
  } catch (error) {
    throw new Error("Foto profil tidak sah atau rosak.");
  }
  if (!bytes || !bytes.length || bytes.length > 800 * 1024) {
    throw new Error("Foto profil tidak sah atau terlalu besar.");
  }
  return { mimeType: mimeType, bytes: bytes };
}

function getProfilePhotoFolder_() {
  const folderId = String(PropertiesService.getScriptProperties().getProperty("PROFILE_PHOTO_FOLDER_ID") || "").trim();
  if (!folderId) {
    throw new Error("Folder foto profil belum disediakan. Hubungi pentadbir.");
  }
  try {
    const folder = DriveApp.getFolderById(folderId);
    folder.getName();
    return folder;
  } catch (error) {
    throw new Error("Folder foto profil tidak dapat diakses. Hubungi pentadbir.");
  }
}

function isFileInFolder_(file, folderId) {
  if (!file || !folderId) return false;
  const parents = file.getParents();
  while (parents.hasNext()) {
    if (String(parents.next().getId()) === String(folderId)) return true;
  }
  return false;
}

function getVerifiedProfilePhotoFile_(fileId, folder) {
  if (!fileId || !folder) return null;
  try {
    const file = DriveApp.getFileById(String(fileId));
    if (!isFileInFolder_(file, folder.getId()) || file.isTrashed()) return null;
    return file;
  } catch (error) {
    return null;
  }
}

function runProfilePhotoMetadataDiagnostic_() {
  const result = {
    ok: false,
    folder_accessible: false,
    references: {
      checked: 0,
      valid: 0,
      missing_or_inaccessible: 0,
      trashed: 0,
      wrong_direct_parent: 0,
      invalid_mime: 0,
      metadata_read_error: 0,
      unresolved: 0
    },
    runtime_capability: {
      read: "UNKNOWN",
      create_upload: "NOT_PROVEN_WITHOUT_MUTATION",
      trash_remove: "NOT_PROVEN_WITHOUT_MUTATION"
    }
  };

  let folder;
  try {
    folder = getProfilePhotoFolder_();
    result.folder_accessible = true;
  } catch (error) {
    console.log(JSON.stringify(result));
    return result;
  }

  let rows;
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEETS.students);
    if (!sheet) {
      console.log(JSON.stringify(result));
      return result;
    }
    rows = getRowsAsObjects_(sheet);
  } catch (error) {
    console.log(JSON.stringify(result));
    return result;
  }

  result.references = collectProfilePhotoMetadataDiagnostic_(rows, folder);
  result.ok = true;

  if (result.references.checked === 0 || result.references.unresolved > 0) {
    result.runtime_capability.read = "UNKNOWN";
  } else if (result.references.valid === result.references.checked) {
    result.runtime_capability.read = "PASS";
  } else {
    result.runtime_capability.read = "FAIL";
  }

  console.log(JSON.stringify(result));
  return result;
}

function collectProfilePhotoMetadataDiagnostic_(rows, folder) {
  const references = {
    checked: 0,
    valid: 0,
    missing_or_inaccessible: 0,
    trashed: 0,
    wrong_direct_parent: 0,
    invalid_mime: 0,
    metadata_read_error: 0,
    unresolved: 0
  };

  (rows || []).forEach(function (row) {
    if (!isActive_(row && row.status)) return;

    const fileId = String(row && row.photo_file_id || "").trim();
    if (!fileId) return;

    references.checked += 1;
    const category = classifyProfilePhotoReference_(fileId, folder);
    references[category] += 1;

    if (category === "missing_or_inaccessible" ||
        category === "metadata_read_error") {
      references.unresolved += 1;
    }
  });

  return references;
}

function classifyProfilePhotoReference_(fileId, folder) {
  let file;

  try {
    file = DriveApp.getFileById(String(fileId));
  } catch (error) {
    return "missing_or_inaccessible";
  }

  try {
    if (file.isTrashed()) return "trashed";
    if (!isFileInFolder_(file, folder.getId())) return "wrong_direct_parent";

    const mimeType = normalizeText_(file.getMimeType());
    if (["image/jpeg", "image/png", "image/webp"].indexOf(mimeType) === -1) {
      return "invalid_mime";
    }
  } catch (error) {
    return "metadata_read_error";
  }

  return "valid";
}
function safelyTrashProfilePhoto_(fileId, folder) {
  const file = getVerifiedProfilePhotoFile_(fileId, folder);
  if (!file) return false;
  try {
    file.setTrashed(true);
    return true;
  } catch (error) {
    return false;
  }
}

function submitStudentProfilePhoto(payload) {
  const studentId = String(payload && (payload.student_id || payload.id) || "").trim();
  const noMatrik = String(payload && (payload.no_matrik || payload.matric) || "").trim();
  const student = findActiveStudent_(studentId, noMatrik);
  if (!student) {
    throw new Error("Akses sesi pelajar tidak sah.");
  }
  const image = validateProfilePhotoImage_(payload);

  return withScriptLock_(function () {
    const sheet = getSheet_(SHEETS.students);
    const found = findStudentRowById_(sheet, student.student_id);
    if (!found || normalizeText_(found.record.no_matrik) !== normalizeText_(noMatrik) || !isActive_(found.record.status)) {
      throw new Error("Akses sesi pelajar tidak sah.");
    }
    const folder = getProfilePhotoFolder_();
    const oldFileId = String(found.record.photo_file_id || "").trim();
    const timestamp = now_();
    const fileName = "profile_" + sanitizeFilenamePart_(student.student_id) + "_" +
      Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyyMMdd-HHmmss") + ".jpg";
    const sourceBlob = Utilities.newBlob(image.bytes, image.mimeType, fileName);
    const jpegBlob = image.mimeType === "image/jpeg"
      ? sourceBlob
      : sourceBlob.getAs(MimeType.JPEG).setName(fileName);
    let newFile = null;
    let metadataSaved = false;
    try {
      newFile = folder.createFile(jpegBlob);
      updateRowByHeaders_(sheet, found.rowNumber, {
        photo_file_id: newFile.getId(),
        photo_updated_at: timestamp
      });
      SpreadsheetApp.flush();
      invalidateProfilePhotoIndicatorCache_();
      metadataSaved = true;
      if (oldFileId && oldFileId !== newFile.getId()) {
        safelyTrashProfilePhoto_(oldFileId, folder);
      }
      appendAuditLog("UPDATE_STUDENT_PROFILE_PHOTO", "", "Student", found.record.nama || "", "", "STUDENT", found.record.student_id);
      return { student_id: found.record.student_id, has_profile_photo: true, photo_updated_at: timestamp };
    } catch (error) {
      if (!metadataSaved && newFile) {
        try { newFile.setTrashed(true); } catch (cleanupError) { /* Preserve the actionable error. */ }
      }
      throw error;
    }
  }, "Foto profil sedang dikemas kini. Sila cuba sebentar lagi.");
}

function validateProfilePhotoViewer_(payload) {
  const role = normalizeText_(payload && payload.role);
  if (role === "student") {
    const student = findActiveStudent_(payload.student_id || payload.id, payload.no_matrik || payload.matric);
    if (!student) throw new Error("Akses sesi pelajar tidak sah.");
    return { role: role, studentId: String(student.student_id) };
  }
  if (role === "warden") {
    const warden = findActiveWarden_(payload.nama_warden || payload.warden_name || payload.name, payload.pin);
    if (!warden) throw new Error("Akses sesi warden tidak sah.");
    return { role: role };
  }
  if (role === "guard") {
    const guard = findActiveGuard_(payload.nama_guard || payload.guard_name || payload.name, payload.pin);
    if (!guard) throw new Error("Akses sesi guard tidak sah.");
    return { role: role };
  }
  if (role === "admin") {
    validateAdminCredentials_(payload);
    return { role: role };
  }
  throw new Error("Akses sesi diperlukan.");
}

function getStudentProfilePhotos(payload) {
  const viewer = validateProfilePhotoViewer_(payload || {});
  const variant = normalizeText_(payload && payload.photo_variant || "full");
  if (["thumbnail", "full"].indexOf(variant) === -1) {
    throw new Error("Varian foto profil tidak sah.");
  }
  let requestedIds = Array.isArray(payload && payload.student_ids) ? payload.student_ids : [];
  requestedIds = requestedIds.map((id) => String(id || "").trim()).filter(Boolean);
  if (viewer.role === "student") {
    if (requestedIds.length && requestedIds.some((id) => normalizeText_(id) !== normalizeText_(viewer.studentId))) {
      throw new Error("Pelajar hanya boleh mengakses foto profil sendiri.");
    }
    requestedIds = [viewer.studentId];
  }
  if (viewer.role === "warden" || viewer.role === "guard") {
    const operationalIds = {};
    getTodayRecordRows_().forEach((row) => { operationalIds[normalizeText_(row.student_id)] = true; });
    if (requestedIds.some((id) => !operationalIds[normalizeText_(id)])) {
      throw new Error("Foto hanya boleh diakses untuk rekod operasi semasa.");
    }
  }
  if (requestedIds.length > 100) {
    throw new Error("Terlalu banyak foto diminta dalam satu permintaan.");
  }
  const requested = {};
  requestedIds.forEach((id) => { requested[normalizeText_(id)] = true; });
  if (!Object.keys(requested).length) return { photos: [] };

  const folder = getProfilePhotoFolder_();
  const photoEntries = getRowsAsObjects_(getSheet_(SHEETS.students)).reduce((result, student) => {
    if (!requested[normalizeText_(student.student_id)] || !hasCellValue_(student.photo_file_id)) return result;
    const file = getVerifiedProfilePhotoFile_(student.photo_file_id, folder);
    if (!file) return result;
    const mimeType = String(file.getMimeType() || "").toLowerCase();
    if (["image/jpeg", "image/png", "image/webp"].indexOf(mimeType) === -1) return result;
    result.push({
      studentId: String(student.student_id || ""),
      fileId: String(student.photo_file_id || ""),
      file: file,
      mimeType: mimeType,
      photoUpdatedAt: student.photo_updated_at || ""
    });
    return result;
  }, []);
  if (variant === "thumbnail") {
    return { photos: fetchProfilePhotoThumbnails_(photoEntries) };
  }
  const photos = photoEntries.reduce((result, entry) => {
    const bytes = entry.file.getBlob().getBytes();
    if (!bytes.length || bytes.length > 800 * 1024) return result;
    result.push({
      student_id: entry.studentId,
      photo_data_uri: "data:" + entry.mimeType + ";base64," + Utilities.base64Encode(bytes),
      photo_updated_at: entry.photoUpdatedAt
    });
    return result;
  }, []);
  return { photos: photos };
}

function fetchProfilePhotoThumbnails_(photoEntries) {
  if (!photoEntries.length) return [];
  let authorization;
  try {
    authorization = "Bearer " + ScriptApp.getOAuthToken();
  } catch (error) {
    console.warn("Profile photo thumbnail authorization failed", { error_type: "AuthorizationError" });
    return [];
  }
  let metadataResponses;
  try {
    metadataResponses = UrlFetchApp.fetchAll(photoEntries.map((entry) => ({
      url: "https://www.googleapis.com/drive/v3/files/" + encodeURIComponent(entry.fileId) +
        "?fields=thumbnailLink%2Ctrashed&supportsAllDrives=true",
      method: "get",
      headers: { Authorization: authorization },
      muteHttpExceptions: true
    })));
  } catch (error) {
    console.warn("Profile photo thumbnail metadata request failed", { error_type: "FetchError" });
    return [];
  }

  const thumbnailEntries = [];
  metadataResponses.forEach((response, index) => {
    if (response.getResponseCode() !== 200) return;
    let metadata;
    try {
      metadata = JSON.parse(response.getContentText() || "{}");
    } catch (error) {
      return;
    }
    if (!metadata || metadata.trashed === true || !metadata.thumbnailLink) return;
    thumbnailEntries.push({ entry: photoEntries[index], url: String(metadata.thumbnailLink) });
  });
  if (!thumbnailEntries.length) return [];

  let thumbnailResponses;
  try {
    thumbnailResponses = UrlFetchApp.fetchAll(thumbnailEntries.map((item) => ({
      url: item.url,
      method: "get",
      headers: { Authorization: authorization },
      followRedirects: true,
      muteHttpExceptions: true
    })));
  } catch (error) {
    console.warn("Profile photo thumbnail content request failed", { error_type: "FetchError" });
    return [];
  }

  return thumbnailResponses.reduce((result, response, index) => {
    if (response.getResponseCode() !== 200) return result;
    const blob = response.getBlob();
    const mimeType = String(blob.getContentType() || "").toLowerCase();
    const bytes = blob.getBytes();
    if (["image/jpeg", "image/png", "image/webp"].indexOf(mimeType) === -1 ||
        !bytes.length || bytes.length > 256 * 1024) return result;
    const entry = thumbnailEntries[index].entry;
    result.push({
      student_id: entry.studentId,
      photo_data_uri: "data:" + mimeType + ";base64," + Utilities.base64Encode(bytes),
      photo_updated_at: entry.photoUpdatedAt
    });
    return result;
  }, []);
}

function removeStudentProfilePhoto(payload) {
  const admin = validateAdminCredentials_(payload);
  const studentId = String(payload && payload.student_id || "").trim();
  if (!studentId) throw new Error("student_id diperlukan.");
  return withScriptLock_(function () {
    const sheet = getSheet_(SHEETS.students);
    const found = findStudentRowById_(sheet, studentId);
    if (!found) throw new Error("Pelajar tidak dijumpai.");
    const oldFileId = String(found.record.photo_file_id || "").trim();
    const folder = oldFileId ? getProfilePhotoFolder_() : null;
    updateRowByHeaders_(sheet, found.rowNumber, { photo_file_id: "", photo_updated_at: "" });
    SpreadsheetApp.flush();
    invalidateProfilePhotoIndicatorCache_();
    let fileRemoved = false;
    if (oldFileId) {
      fileRemoved = safelyTrashProfilePhoto_(oldFileId, folder);
    }
    appendAuditLog(
      "REMOVE_STUDENT_PROFILE_PHOTO", "", "Admin", getSafeAdminIdentity_(admin),
      JSON.stringify({ student_name: String(found.record.nama || ""), file_removed: fileRemoved }),
      "STUDENT", found.record.student_id
    );
    return { student_id: found.record.student_id, has_profile_photo: false, photo_updated_at: "" };
  }, "Foto profil sedang dikemas kini. Sila cuba sebentar lagi.");
}

function getTodayRecords() {
  return addWardenApprovalRoles_(getTodayRecordRows_()).map((row) => ({
    nama: String(row.nama || ""),
    kelas: String(row.kelas || ""),
    jenis_permohonan: String(row.jenis_permohonan || ""),
    status: String(row.status || ""),
    warden_approve_role: row.warden_approve_role,
    lewat: String(row.lewat || ""),
    belum_masuk: String(row.status || "") === STATUS.out && !hasCellValue_(row.masa_masuk)
  }));
}

function isNoGuardDepartureEnabled_() {
  if (typeof PropertiesService === "undefined") return false;
  const value = PropertiesService.getScriptProperties().getProperty(NO_GUARD_DEPARTURE_PROPERTY);
  return normalizeText_(value) === "true";
}

function getCurrentHostelSummary() {
  return toPublicCurrentHostelSummary_(loadCurrentHostelPresence_());
}

function getCurrentHostelRoster(payload) {
  validateCurrentHostelRosterViewer_(payload);
  return toAuthenticatedCurrentHostelRoster_(loadCurrentHostelPresence_());
}

function validateCurrentHostelRosterViewer_(payload) {
  const data = payload || {};
  const role = normalizeText_(data.role);
  if (role === "admin") {
    validateAdminCredentials_(data);
    return "admin";
  }
  if (role === "warden" && findActiveWarden_(data.nama_warden || data.warden_name || data.name, data.pin)) {
    return "warden";
  }
  if (role === "guard" && findActiveGuard_(data.nama_guard || data.guard_name || data.name, data.pin)) {
    return "guard";
  }
  throw new Error("Akses staff diperlukan.");
}

function loadCurrentHostelPresence_() {
  return getCachedOrLoad_(
    "currentHostelPresence",
    SCRIPT_CACHE.ttl.currentHostelPresence,
    isCachedCurrentHostelPresence_,
    function () {
      return buildCurrentHostelPresenceFromRows_(
        getRowsAsObjects_(getSheet_(SHEETS.students)),
        getRowsAsObjects_(getSheet_(SHEETS.requests)),
        getStudentLoginDirectory(),
        now_()
      );
    }
  );
}

function currentHostelRequestTimestamp_(row) {
  const parsed = parseDateForSort_(row && (row.masa_mohon || row.tarikh));
  return parsed ? parsed.getTime() : 0;
}

function currentHostelRequestIdentityKey_(studentId, noMatrik) {
  const normalizedStudentId = normalizeText_(studentId);
  const normalizedNoMatrik = normalizeText_(noMatrik);
  if (normalizedStudentId && normalizedNoMatrik) {
    return "BOTH:" + JSON.stringify([normalizedStudentId, normalizedNoMatrik]);
  }
  if (normalizedStudentId) return "STUDENT:" + normalizedStudentId;
  if (normalizedNoMatrik) return "MATRIC:" + normalizedNoMatrik;
  return "";
}

function isLaterCurrentHostelRequestCandidate_(candidate, selected) {
  return !selected || candidate.timestamp > selected.timestamp ||
    (candidate.timestamp === selected.timestamp && candidate.rowIndex >= selected.rowIndex);
}

function buildLatestCurrentHostelRequestMap_(requestRows) {
  const latestRequestByStudent = new Map();
  (requestRows || []).forEach(function (row, rowIndex) {
    const key = currentHostelRequestIdentityKey_(row && row.student_id, row && row.no_matrik);
    if (!key) return;
    const candidate = {
      row: row,
      timestamp: currentHostelRequestTimestamp_(row),
      rowIndex: rowIndex
    };
    const selected = latestRequestByStudent.get(key);
    if (isLaterCurrentHostelRequestCandidate_(candidate, selected)) {
      latestRequestByStudent.set(key, candidate);
    }
  });
  return latestRequestByStudent;
}

function selectAuthoritativeCurrentRequestForStudent_(student, latestRequestByStudent) {
  const studentId = normalizeText_(student && student.student_id);
  const noMatrik = normalizeText_(student && student.no_matrik);
  const keys = [
    currentHostelRequestIdentityKey_(studentId, noMatrik),
    currentHostelRequestIdentityKey_(studentId, ""),
    currentHostelRequestIdentityKey_("", noMatrik)
  ];
  let selected = null;
  keys.forEach(function (key) {
    if (!key) return;
    const candidate = latestRequestByStudent.get(key);
    if (candidate && isLaterCurrentHostelRequestCandidate_(candidate, selected)) {
      selected = candidate;
    }
  });
  return selected ? selected.row : null;
}

function buildCurrentHostelPresenceFromRows_(studentRows, requestRows, loginDirectory, generatedAt) {
  const activeStudents = (studentRows || []).filter(function (student) {
    return isActive_(student.status);
  });
  const latestRequestByStudent = buildLatestCurrentHostelRequestMap_(requestRows);
  const configuredGroups = Array.isArray(loginDirectory && loginDirectory.groups)
    ? loginDirectory.groups
    : [];
  const groupByStudentId = {};
  const groups = configuredGroups.map(function (group, index) {
    const projectedGroup = {
      key: "resident-group-" + String(index + 1),
      label: String(group.label || "Kumpulan Pelajar").trim() || "Kumpulan Pelajar",
      count: 0,
      students: []
    };
    (group.students || []).forEach(function (student) {
      const studentId = normalizeText_(student && student.student_id);
      if (studentId) groupByStudentId[studentId] = projectedGroup;
    });
    return projectedGroup;
  });
  let fallbackGroup = null;
  let totalOutNow = 0;

  activeStudents.forEach(function (student) {
    const currentRequest = selectAuthoritativeCurrentRequestForStudent_(student, latestRequestByStudent);
    const currentlyOut = String(currentRequest && currentRequest.status || "").trim().toUpperCase() === STATUS.out;
    if (currentlyOut) {
      totalOutNow += 1;
      return;
    }

    let group = groupByStudentId[normalizeText_(student.student_id)];
    if (!group) {
      if (!fallbackGroup) {
        fallbackGroup = {
          key: "resident-group-unconfigured",
          label: "Belum Dikonfigurasi",
          count: 0,
          students: []
        };
        groups.push(fallbackGroup);
      }
      group = fallbackGroup;
    }
    group.count += 1;
    group.students.push({ nama: String(student.nama || "Pelajar").trim() || "Pelajar" });
  });

  groups.forEach(function (group) {
    group.students.sort(function (left, right) {
      return left.nama.localeCompare(right.nama, "ms", { sensitivity: "base" });
    });
  });

  return {
    generated_at: generatedAt || now_(),
    total_active_students: activeStudents.length,
    total_out_now: totalOutNow,
    total_in_hostel: activeStudents.length - totalOutNow,
    groups: groups
  };
}

function toPublicCurrentHostelSummary_(presence) {
  return {
    generated_at: presence.generated_at,
    total_active_students: presence.total_active_students,
    total_out_now: presence.total_out_now,
    total_in_hostel: presence.total_in_hostel,
    hostel_groups: (presence.groups || []).map(function (group) {
      return { key: group.key, label: group.label, count: group.count };
    })
  };
}

function toAuthenticatedCurrentHostelRoster_(presence) {
  return {
    generated_at: presence.generated_at,
    total: presence.total_in_hostel,
    total_active_students: presence.total_active_students,
    total_out_now: presence.total_out_now,
    groups: (presence.groups || []).map(function (group) {
      return {
        key: group.key,
        label: group.label,
        count: group.count,
        students: group.students.map(function (student) { return { nama: student.nama }; })
      };
    })
  };
}

function readNoGuardDepartureConfig_() {
  return { enabled: isNoGuardDepartureEnabled_() };
}

function getNoGuardDepartureConfig(payload) {
  validateAdminCredentials_(payload);
  return readNoGuardDepartureConfig_();
}

function updateNoGuardDepartureConfig(payload) {
  const admin = validateAdminCredentials_(payload);
  const enabled = requireBoolean_(payload && payload.enabled, "enabled");
  return withScriptLock_(function () {
    PropertiesService.getScriptProperties().setProperty(NO_GUARD_DEPARTURE_PROPERTY, String(enabled));
    appendAuditLog(
      "UPDATE_NO_GUARD_DEPARTURE_CONFIG", "", "Admin", getSafeAdminIdentity_(admin),
      JSON.stringify({ enabled: enabled }), "SYSTEM_CONFIG", NO_GUARD_DEPARTURE_PROPERTY
    );
    return readNoGuardDepartureConfig_();
  }, "Tetapan fallback pengesahan keluar sedang dikemas kini. Sila cuba sebentar lagi.");
}

function getAnnouncementBannerAdmin(payload) {
  validateAdminCredentials_(payload);
  return readAnnouncementBannerConfig_();
}

function updateAnnouncementBanner(payload) {
  const admin = validateAdminCredentials_(payload);
  const data = payload || {};
  const text = String(data.text === undefined || data.text === null ? "" : data.text).trim();
  const active = requireBoolean_(data.active, "active");
  const important = requireBoolean_(data.important, "important");

  if (active && !text) {
    throw new Error("Teks pengumuman diperlukan apabila banner aktif.");
  }
  if (text.length > ANNOUNCEMENT_BANNER_MAX_LENGTH) {
    throw new Error("Teks pengumuman tidak boleh melebihi " + ANNOUNCEMENT_BANNER_MAX_LENGTH + " aksara.");
  }

  return withScriptLock_(function () {
    const updatedAt = now_();
    const updatedBy = getSafeAdminIdentity_(admin);
    const properties = PropertiesService.getScriptProperties();
    properties.setProperties({
      ANNOUNCEMENT_BANNER_TEXT: text,
      ANNOUNCEMENT_BANNER_ACTIVE: String(active),
      ANNOUNCEMENT_BANNER_IMPORTANT: String(important),
      ANNOUNCEMENT_BANNER_UPDATED_AT: updatedAt,
      ANNOUNCEMENT_BANNER_UPDATED_BY: updatedBy
    }, false);

    appendAuditLog(
      "UPDATE_ANNOUNCEMENT_BANNER", "", "Admin", updatedBy,
      JSON.stringify({ active: active, important: important, text_summary: text.slice(0, 120) }),
      "SYSTEM_CONFIG", "ANNOUNCEMENT_BANNER"
    );
    return readAnnouncementBannerConfig_();
  }, "Notis banner sedang dikemas kini. Sila cuba sebentar lagi.");
}

function getAnnouncementBanner(payload) {
  validateAnnouncementBannerViewer_(payload);
  const config = readAnnouncementBannerConfig_();
  if (!config.active || !config.text) {
    return { active: false };
  }
  return {
    active: true,
    important: config.important,
    text: config.text,
    updated_at: config.updated_at
  };
}

function readAnnouncementBannerConfig_() {
  const properties = PropertiesService.getScriptProperties();
  return {
    text: String(properties.getProperty(ANNOUNCEMENT_BANNER_PROPERTIES.text) || "").trim(),
    active: normalizeStoredBoolean_(properties.getProperty(ANNOUNCEMENT_BANNER_PROPERTIES.active)),
    important: normalizeStoredBoolean_(properties.getProperty(ANNOUNCEMENT_BANNER_PROPERTIES.important)),
    updated_at: String(properties.getProperty(ANNOUNCEMENT_BANNER_PROPERTIES.updatedAt) || "").trim(),
    updated_by: String(properties.getProperty(ANNOUNCEMENT_BANNER_PROPERTIES.updatedBy) || "").trim()
  };
}

function validateAnnouncementBannerViewer_(payload) {
  const data = payload || {};
  const role = normalizeText_(data.role);
  if (role === "student" && findActiveStudent_(data.student_id || data.id, data.no_matrik || data.matric)) return true;
  if (role === "warden" && findActiveWarden_(data.nama_warden || data.warden_name || data.name, data.pin)) return true;
  if (role === "guard" && findActiveGuard_(data.nama_guard || data.guard_name || data.name, data.pin)) return true;
  if (role === "admin") {
    validateAdminCredentials_(data);
    return true;
  }
  throw new Error("Akses sesi diperlukan.");
}

function getOperationalTodayRecords(payload) {
  const role = normalizeText_(payload && payload.role);
  let authenticatedStudent = null;

  if (role === "student") {
    const studentId = payload.student_id || payload.id;
    const noMatrik = payload.no_matrik || payload.matric;
    authenticatedStudent = findActiveStudent_(studentId, noMatrik);
    if (!authenticatedStudent) {
      throw new Error("Akses sesi pelajar tidak sah.");
    }
  } else if (role === "warden") {
    const name = payload.nama_warden || payload.warden_name || payload.name;
    if (!findActiveWarden_(name, payload.pin)) {
      throw new Error("Akses sesi warden tidak sah.");
    }
  } else if (role === "guard") {
    const name = payload.nama_guard || payload.guard_name || payload.name;
    if (!findActiveGuard_(name, payload.pin)) {
      throw new Error("Akses sesi guard tidak sah.");
    }
  } else {
    throw new Error("Akses sesi diperlukan.");
  }

  const sourceRows = addWardenApprovalRoles_(addProfilePhotoIndicators_(getTodayRecordRows_()));
  const rows = addOperationalUrgency_(sourceRows, new Date());
  const projectedRows = role === "warden"
    ? addWardenDeparturePriorityProjection_(rows)
    : rows;
  const visibleRows = authenticatedStudent
    ? projectedRows.filter((row) => normalizeText_(row.student_id) === normalizeText_(authenticatedStudent.student_id))
    : projectedRows;
  const roleProjectedRows = role === "warden" || role === "student"
    ? addDepartureConfirmationProjection_(visibleRows)
    : visibleRows;
  return projectGuardianContactBoundary_(roleProjectedRows, role);
}

function projectGuardianContactBoundary_(rows, role) {
  return (rows || []).map(function (row) {
    const projected = Object.assign({}, row);
    delete projected.telefon_waris;
    delete projected.hubungan_waris;
    delete projected.nama_waris;
    if (role === "warden") {
      projected.guardian_contact_available = isGuardianContactEligible_(row, row.operational_urgency) &&
        Boolean(normalizeGuardianPhoneForTel_(row.telefon_waris));
    }
    return projected;
  });
}

function isGuardianContactEligible_(record, urgency) {
  const status = String(record && record.status || "").trim();
  const requestType = String(record && record.jenis_permohonan || "").trim().toUpperCase();
  if (requestType === REQUEST_TYPE.emergency &&
      (status === STATUS.pending || status === STATUS.approved)) {
    return true;
  }
  const urgencyState = String(urgency && urgency.state || "").trim().toUpperCase();
  return status === STATUS.out && (urgencyState === "CRITICAL" || urgencyState === "ACTION_REQUIRED");
}

function getGuardianContactAuditContext_(record, urgency) {
  if (String(record && record.jenis_permohonan || "").trim().toUpperCase() === REQUEST_TYPE.emergency &&
      (String(record && record.status || "").trim() === STATUS.pending ||
       String(record && record.status || "").trim() === STATUS.approved)) {
    return "EMERGENCY_REQUEST";
  }
  return String(urgency && urgency.state || "").trim().toUpperCase() === "ACTION_REQUIRED"
    ? "ACTION_REQUIRED_RETURN"
    : "CRITICAL_RETURN";
}

// Rekod lama disimpan sebagai nombor, jadi 0 di depan telah hilang.
function restorePhoneLeadingZero_(value) {
  const text = String(value === undefined || value === null ? "" : value).trim();
  return /^(?!1[38]00)[13-9]\d{7,9}$/.test(text) ? "0" + text : text;
}

// Apostrof menjadikan sel teks, supaya Sheets tidak membuang 0 di depan.
function guardianPhoneCellValue_(value) {
  const text = String(value === undefined || value === null ? "" : value).trim();
  return /^0\d+$/.test(text) ? "'" + text : text;
}

function normalizeGuardianPhoneForTel_(value) {
  const source = restorePhoneLeadingZero_(value);
  if (!source || !/^[+\d\s().-]+$/.test(source)) return "";
  const plusMatches = source.match(/\+/g) || [];
  if (plusMatches.length > 1 || (plusMatches.length === 1 && source.charAt(0) !== "+")) return "";
  const normalized = source.replace(/[\s().-]/g, "");
  if (!/^\+?\d{7,15}$/.test(normalized)) return "";
  return normalized;
}

function getGuardianContact(payload) {
  const data = payload || {};
  const warden = findActiveWarden_(data.nama_warden || data.warden_name || data.name, data.pin);
  if (!warden) throw new Error("Akses sesi warden tidak sah.");

  const requestId = String(data.request_id || "").trim();
  if (!requestId) throw new Error("ID permohonan diperlukan.");
  const found = findRowByRequestId_(requestId);
  if (!found) throw new Error("Permohonan tidak ditemui.");

  const record = found.record;
  const urgency = getOperationalUrgency_(record, new Date());
  if (!isGuardianContactEligible_(record, urgency)) {
    throw new Error("Akses maklumat penjaga tidak lagi tersedia untuk permohonan ini.");
  }

  const dialablePhone = normalizeGuardianPhoneForTel_(record.telefon_waris);
  if (!dialablePhone) return { available: false };

  const actorRole = deriveWardenStaffRole(warden) === "HEP" ? "HEP" : "Warden";
  const context = getGuardianContactAuditContext_(record, urgency);
  const auditRecord = appendAuditLog(
    "GUARDIAN_CONTACT_ACCESSED", requestId, actorRole, warden.nama_warden,
    JSON.stringify({ context: context })
  );
  if (!auditRecord) throw new Error("Akses maklumat penjaga gagal diaudit. Sila cuba lagi.");

  return {
    available: true,
    guardian_name: "",
    guardian_relation: String(record.hubungan_waris || "").trim(),
    guardian_phone: restorePhoneLeadingZero_(record.telefon_waris),
    call_uri: "tel:" + dialablePhone
  };
}

function addOperationalUrgency_(rows, now) {
  return (rows || []).map((row) => Object.assign({}, row, {
    operational_urgency: getOperationalUrgency_(row, now)
  }));
}

function addWardenDeparturePriorityProjection_(rows) {
  let outingTypes = [];
  try {
    outingTypes = getOutingTypes();
  } catch (error) {
    outingTypes = [];
  }

  const departureTimeByType = {};
  (outingTypes || []).forEach(function (type) {
    const typeCode = String(type && type.type_code || "").trim().toUpperCase();
    if (!typeCode) return;
    departureTimeByType[typeCode] = normalizeSheetTimeValue_(type.earliest_departure_time);
  });

  return (rows || []).map(function (row) {
    const typeCode = String(row && row.jenis_permohonan || "").trim().toUpperCase();
    const snapshottedTime = normalizeSheetTimeValue_(row && row.earliest_departure_time);
    return Object.assign({}, row, {
      earliest_departure_time: snapshottedTime || departureTimeByType[typeCode] || ""
    });
  });
}

function addProfilePhotoIndicators_(rows) {
  const photoByStudentId = getCachedOrLoad_(
    "profilePhotoIndicators",
    SCRIPT_CACHE.ttl.profilePhotoIndicators,
    isCachedProfilePhotoIndicators_,
    function () {
      const indicators = {};
      getRowsAsObjects_(getSheet_(SHEETS.students)).forEach((student) => {
        indicators[normalizeText_(student.student_id)] = {
          has_profile_photo: hasCellValue_(student.photo_file_id),
          photo_updated_at: student.photo_updated_at || ""
        };
      });
      return indicators;
    }
  );
  return (rows || []).map((row) => {
    const photo = photoByStudentId[normalizeText_(row.student_id)] || {};
    return Object.assign({}, row, {
      has_profile_photo: Boolean(photo.has_profile_photo),
      photo_updated_at: photo.photo_updated_at || ""
    });
  });
}

function getTodayRecordRows_() {
  return getCachedOrLoad_(
    "operationalTodayRecords",
    SCRIPT_CACHE.ttl.operationalTodayRecords,
    isCachedOperationalRows_,
    function () {
      const todayKey = formatDate_(new Date());
      return getRowsAsObjects_(getSheet_(SHEETS.requests))
        .filter((row) => {
          const rowDateKey = normalizeDateKey_(row.tarikh) || normalizeDateKey_(row.masa_mohon);
          const returnDateKey = normalizeDateKey_(row.tarikh_balik);
          const isTodayActivity = rowDateKey === todayKey ||
            returnDateKey === todayKey ||
            isDateValueToday_(row.masa_mohon, todayKey) ||
            isDateValueToday_(row.masa_approve, todayKey) ||
            isDateValueToday_(row.masa_keluar, todayKey) ||
            isDateValueToday_(row.masa_masuk, todayKey) ||
            isDateValueToday_(row.masa_batal_pelajar, todayKey);
          const activeRecord = isActiveRequestStatus_(row.status);
          // Active applications must stay visible even when tarikh is a future leave date.
          const hostelReturnOpen = isHostelReturnRequest_(row) && isOpenHostelReturnStatus_(row.status);
          return isTodayActivity || activeRecord || hostelReturnOpen;
        });
    }
  );
}

function isActiveRequestStatus_(status) {
  const text = String(status || "");
  return text === STATUS.pending || text === STATUS.approved || text === STATUS.out;
}

function hasActiveRequestForStudent_(student, requestRows) {
  const studentId = normalizeText_(student && student.student_id);
  const noMatrik = normalizeText_(student && student.no_matrik);

  if (!studentId && !noMatrik) {
    return false;
  }

  const rows = Array.isArray(requestRows)
    ? requestRows
    : getRowsAsObjects_(getSheet_(SHEETS.requests));

  return rows.some((row) => (
    isActiveRequestStatus_(row.status) &&
    (
      (studentId && normalizeText_(row.student_id) === studentId) ||
      (noMatrik && normalizeText_(row.no_matrik) === noMatrik)
    )
  ));
}

function isOpenHostelReturnStatus_(status) {
  const text = String(status || "");
  return text !== STATUS.done && text !== STATUS.rejected && text !== STATUS.studentCancelled && text !== STATUS.adminClosed;
}

function isDateValueToday_(value, todayKey) {
  return normalizeDateKey_(value) === todayKey;
}

function isAdminRecordOverdue_(row, now) {
  if (String(row && row.lewat || "").trim().toLowerCase() === "ya") return true;
  return isOperationalUrgencyLate_(getOperationalUrgency_(row, now));
}

function toAdminOperationalRecord_(row, now, rolesByName) {
  const urgency = getOperationalUrgency_(row, now);
  const overdue = String(row && row.lewat || "").trim().toLowerCase() === "ya" ||
    isOperationalUrgencyLate_(urgency);
  const returnDate = normalizeDateKey_(row.tarikh_balik);
  const returnTime = normalizeSheetTimeValue_(row.masa_balik_dijangka);
  return {
    request_id: row.request_id || "",
    student_id: row.student_id || "",
    no_matrik: row.no_matrik || "",
    nama: row.nama || "",
    kelas: row.kelas || "",
    jenis_permohonan: row.jenis_permohonan || "",
    status: row.status || "",
    tarikh: row.tarikh || "",
    masa_mohon: row.masa_mohon || "",
    masa_keluar: row.masa_keluar || "",
    masa_masuk: row.masa_masuk || "",
    tarikh_balik: returnDate,
    masa_balik_dijangka: returnTime,
    masa_keluar_dirancang: normalizeSheetTimeValue_(row.masa_keluar_dirancang),
    sebab_tutup_admin: row.sebab_tutup_admin || "",
    masa_tutup_admin: row.masa_tutup_admin || "",
    ditutup_oleh: row.ditutup_oleh || "",
    lokasi_lat: row.lokasi_lat === undefined || row.lokasi_lat === null ? "" : String(row.lokasi_lat),
    lokasi_lng: row.lokasi_lng === undefined || row.lokasi_lng === null ? "" : String(row.lokasi_lng),
    expected_return_at: returnDate && returnTime ? returnDate + " " + returnTime + ":00" : "",
    lewat: overdue,
    tujuan: row.tujuan || "",
    lokasi: row.lokasi || "",
    jenis_kenderaan: row.jenis_kenderaan || "",
    butiran_kenderaan: row.butiran_kenderaan || "",
    permintaan_khas: row.permintaan_khas || "",
    kenderaan_masuk: row.kenderaan_masuk || "",
    permintaan_status: row.permintaan_status || "",
    warden_approve_by: row.warden_approve_by || "",
    warden_approve_role: resolveWardenApprovalRole_(row, rolesByName),
    masa_approve: row.masa_approve || "",
    guard_keluar_by: row.guard_keluar_by || "",
    guard_masuk_by: row.guard_masuk_by || "",
    sebab_batal_pelajar: row.sebab_batal_pelajar || "",
    masa_batal_pelajar: row.masa_batal_pelajar || "",
    dibatalkan_oleh: row.dibatalkan_oleh || "",
    duration_minutes: calculateOutingDurationMinutes_(row),
    duration: calculateOutingDurationMinutes_(row) > 0 ? formatOutingDuration_(calculateOutingDurationMinutes_(row)) : "",
    operational_urgency: urgency
  };
}

function getAdminMonitoring(payload) {
  validateAdminCredentials_(payload);
  const now = new Date();
  const rolesByName = getWardenApprovalRoleDirectory_();
  const activeStatuses = [STATUS.pending, STATUS.approved, STATUS.out];
  const records = getRowsAsObjects_(getSheet_(SHEETS.requests))
    .filter((row) => activeStatuses.indexOf(String(row.status || "")) !== -1)
    .map((row) => toAdminOperationalRecord_(row, now, rolesByName))
    .sort((left, right) => (parseDateForSort_(right.masa_mohon || right.tarikh) || new Date(0)) - (parseDateForSort_(left.masa_mohon || left.tarikh) || new Date(0)));
  const kpis = {
    pending: records.filter((row) => row.status === STATUS.pending).length,
    approved: records.filter((row) => row.status === STATUS.approved).length,
    out: records.filter((row) => row.status === STATUS.out).length,
    not_returned: records.filter((row) => row.status === STATUS.out).length,
    late: records.filter((row) => row.lewat).length,
    emergency: records.filter((row) => row.jenis_permohonan === REQUEST_TYPE.emergency).length
  };
  return { generated_at: now_(), kpis: kpis, records: records };
}

// Read-only Admin report. Period applies to request tarikh, inclusive.
function getAdminStudentMovementTrace(payload) {
  validateAdminCredentials_(payload);
  const data = payload || {};
  const id = String(data.student_id || "").trim();
  const start = validateMovementTraceDate_(data.start_date);
  const end = validateMovementTraceDate_(data.end_date);
  const days = (Date.parse(end) - Date.parse(start)) / 86400000;
  if (days < 0 || days > 365) throw new Error("Tempoh mesti 1 hingga 366 hari.");
  const student = id && getRowsAsObjects_(getSheet_(SHEETS.students)).find((row) => String(row.student_id || "").trim() === id);
  if (!student) throw new Error("student_id tidak sah.");
  let traceRoles = null;
  const records = getRowsAsObjects_(getSheet_(SHEETS.requests))
    .filter((row) => String(row.student_id || "").trim() === id)
    .filter((row) => { const date = normalizeDateKey_(row.tarikh); return date && date >= start && date <= end; })
    .map((row) => {
      const minutes = calculateOutingDurationMinutes_(row);
      const exit = parseDateForSort_(row.masa_keluar), entry = parseDateForSort_(row.masa_masuk);
      const valid = exit && entry && entry.getTime() > exit.getTime();
      return {
        request_id: row.request_id || "", tarikh: normalizeDateKey_(row.tarikh),
        jenis_permohonan: row.jenis_permohonan || "", tujuan: row.tujuan || "", lokasi: row.lokasi || "",
        masa_keluar: row.masa_keluar || "", masa_masuk: row.masa_masuk || "", status: row.status || "",
        duration_minutes: valid ? minutes : null, duration_label: valid ? formatOutingDuration_(minutes) : "",
        lulus_oleh: row.warden_approve_by || "",
        lulus_peranan: row.warden_approve_by
          ? resolveWardenApprovalRole_(row, traceRoles || (traceRoles = getWardenApprovalRoleDirectory_())) : ""
      };
    }).sort((a, b) => a.tarikh.localeCompare(b.tarikh) || String(a.masa_keluar).localeCompare(String(b.masa_keluar)) || String(a.request_id).localeCompare(String(b.request_id)));
  const total = records.reduce((sum, row) => sum + (row.duration_minutes || 0), 0);
  return {
    student: { student_id: id, name: student.nama || "", class: student.kelas || "" },
    period: { start_date: start, end_date: end }, generated_at: now_(),
    summary: { total_records: records.length, completed_outings: records.filter((row) => row.status === STATUS.done).length,
      total_duration_minutes: total, total_duration_label: formatOutingDuration_(total) }, records: records
  };
}

function validateMovementTraceDate_(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error("Tarikh mesti YYYY-MM-DD.");
  const date = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) throw new Error("Tarikh tidak sah.");
  return value;
}

function searchAdminMasterRecords(payload) {
  validateAdminCredentials_(payload);
  const data = payload || {};
  const query = normalizeText_(data.search || data.query || "");
  const month = data.month === "" || data.month === undefined ? 0 : Number(data.month);
  const year = data.year === "" || data.year === undefined ? 0 : Number(data.year);
  const kelas = normalizeText_(data.kelas || "");
  const type = normalizeText_(data.jenis_permohonan || data.request_type || "");
  const status = normalizeText_(data.status || "");
  const page = Math.max(1, Math.floor(Number(data.page) || 1));
  const pageSize = Math.min(50, Math.max(1, Math.floor(Number(data.page_size) || 50)));
  if (month && (!Number.isInteger(month) || month < 1 || month > 12)) throw new Error("Bulan tidak sah.");
  if (year && (!Number.isInteger(year) || year < 2000 || year > 2200)) throw new Error("Tahun tidak sah.");
  const now = new Date();
  const rolesByName = getWardenApprovalRoleDirectory_();
  const filtered = getRowsAsObjects_(getSheet_(SHEETS.requests))
    .filter((row) => !query || [row.nama, row.no_matrik, row.student_id, row.request_id].some((value) => normalizeText_(value).indexOf(query) !== -1))
    .filter((row) => !kelas || normalizeText_(row.kelas) === kelas)
    .filter((row) => !type || normalizeText_(row.jenis_permohonan) === type)
    .filter((row) => !status || normalizeText_(row.status) === status)
    .filter((row) => {
      if (!month && !year) return true;
      const dateKey = normalizeDateKey_(row.tarikh) || normalizeDateKey_(row.masa_mohon);
      if (!dateKey) return false;
      const parts = dateKey.split("-");
      return (!year || Number(parts[0]) === year) && (!month || Number(parts[1]) === month);
    })
    .sort((left, right) => (parseDateForSort_(right.masa_mohon || right.tarikh) || new Date(0)) - (parseDateForSort_(left.masa_mohon || left.tarikh) || new Date(0)));
  const total = filtered.length;
  const start = (page - 1) * pageSize;
  return {
    generated_at: now_(),
    page: page,
    page_size: pageSize,
    total: total,
    total_pages: Math.max(1, Math.ceil(total / pageSize)),
    records: filtered.slice(start, start + pageSize).map((row) => toAdminOperationalRecord_(row, now, rolesByName))
  };
}

function getOutingStats(payload) {
  const now = new Date();
  const month = Number(payload.month || Utilities.formatDate(now, "Asia/Kuala_Lumpur", "M"));
  const year = Number(payload.year || Utilities.formatDate(now, "Asia/Kuala_Lumpur", "yyyy"));
  const kelasFilter = normalizeText_(payload.kelas || "");
  const rows = getRowsAsObjects_(getSheet_(SHEETS.requests))
    .filter((row) => isStatsRecordInMonth_(row, month, year))
    .filter((row) => !kelasFilter || normalizeText_(row.kelas) === kelasFilter)
    .filter((row) => normalizeText_(row.status) !== "" && normalizeText_(row.status) !== "cancelled");

  const totals = {
    total_requests: rows.length,
    total_completed: 0,
    total_pending: 0,
    total_approved: 0,
    total_out: 0,
    total_rejected: 0,
    total_emergency: 0,
    total_normal: 0,
    total_late: 0,
    total_students: 0
  };
  const studentsMap = {};
  const classMap = {};
  const statusMap = {};
  const typeMap = {};

  rows.forEach((row) => {
    const status = String(row.status || "");
    const requestType = String(row.jenis_permohonan || "");
    const studentKey = String(row.student_id || row.no_matrik || row.nama || "").trim() || "UNKNOWN";
    const kelas = String(row.kelas || "Tidak Dinyatakan").trim() || "Tidak Dinyatakan";
    const late = String(row.lewat || "").toLowerCase() === "ya";
    const completed = status === STATUS.done;
    const emergency = requestType === REQUEST_TYPE.emergency;
    const normal = requestType === REQUEST_TYPE.normal;

    if (status === STATUS.done) totals.total_completed += 1;
    if (status === STATUS.pending) totals.total_pending += 1;
    if (status === STATUS.approved) totals.total_approved += 1;
    if (status === STATUS.out) totals.total_out += 1;
    if (status === STATUS.rejected) totals.total_rejected += 1;
    if (emergency) totals.total_emergency += 1;
    if (normal) totals.total_normal += 1;
    if (late) totals.total_late += 1;

    statusMap[status] = (statusMap[status] || 0) + 1;
    if (!typeMap[requestType]) {
      typeMap[requestType] = {
        type_code: requestType,
        display_name: requestTypeLabel_(requestType),
        count: 0
      };
    }
    typeMap[requestType].count += 1;

    studentsMap[studentKey] = true;

    if (!classMap[kelas]) {
      classMap[kelas] = {
        kelas: kelas,
        total_requests: 0,
        completed: 0,
        emergency: 0,
        late: 0,
        studentKeys: {}
      };
    }

    classMap[kelas].total_requests += 1;
    if (completed) classMap[kelas].completed += 1;
    if (emergency) classMap[kelas].emergency += 1;
    if (late) classMap[kelas].late += 1;
    classMap[kelas].studentKeys[studentKey] = true;
  });

  const classSummary = Object.keys(classMap)
    .sort()
    .map((kelas) => ({
      kelas: classMap[kelas].kelas,
      total_requests: classMap[kelas].total_requests,
      completed: classMap[kelas].completed,
      emergency: classMap[kelas].emergency,
      late: classMap[kelas].late,
      total_students: Object.keys(classMap[kelas].studentKeys).length
    }));

  totals.total_students = Object.keys(studentsMap).length;

  return {
    month: month,
    year: year,
    generated_at: now_(),
    totals: totals,
    class_summary: classSummary,
    type_summary: Object.keys(typeMap).sort().map((typeCode) => typeMap[typeCode]),
    status_summary: Object.keys(statusMap).sort().map((status) => ({
      status: status,
      count: statusMap[status]
    }))
  };
}

function getStudentAnnualSummary(payload) {
  const data = payload || {};
  const student = findActiveStudent_(
    data.student_id || data.id,
    data.no_matrik || data.matric
  );
  if (!student) {
    throw new Error("Akses sesi pelajar tidak sah.");
  }

  const year = Number(Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyy"));
  const annualRecords = getRowsAsObjects_(getSheet_(SHEETS.requests))
    .filter((row) => isRecordForStudent_(row, student))
    .filter((row) => String(row.status || "").trim().toUpperCase() === STATUS.done)
    .filter((row) => isStatsRecordInYear_(row, year));

  const historyRecords = annualRecords
    .map((row) => ({
      tarikh: normalizeDateKey_(row.tarikh) || normalizeDateKey_(row.masa_mohon),
      jenis_permohonan: String(row.jenis_permohonan || "").trim(),
      status: STATUS.done
    }))
    .sort((left, right) => String(right.tarikh).localeCompare(String(left.tarikh)));

  return {
    year: year,
    total_outings: annualRecords.length,
    history_records: historyRecords
  };
}

function getAdminIndividualStats(payload) {
  validateAdminCredentials_(payload);

  const data = payload || {};
  const now = new Date();
  const month = Number(data.month || Utilities.formatDate(now, "Asia/Kuala_Lumpur", "M"));
  const year = Number(data.year || Utilities.formatDate(now, "Asia/Kuala_Lumpur", "yyyy"));
  const kelasFilter = normalizeText_(data.kelas || "");
  if (!Number.isInteger(month) || month < 1 || month > 12 || !Number.isInteger(year) || year < 2000) {
    throw new Error("Bulan atau tahun statistik tidak sah.");
  }

  const studentsMap = {};
  getRowsAsObjects_(getSheet_(SHEETS.requests))
    .filter((row) => String(row.status || "").trim().toUpperCase() === STATUS.done)
    .filter((row) => isStatsRecordInMonth_(row, month, year))
    .filter((row) => !kelasFilter || normalizeText_(row.kelas) === kelasFilter)
    .forEach((row) => {
      const studentKey = String(row.student_id || row.no_matrik || row.nama || "").trim();
      if (!studentKey) {
        return;
      }

      if (!studentsMap[studentKey]) {
        studentsMap[studentKey] = {
          student_name: String(row.nama || "Tidak Dinyatakan").trim() || "Tidak Dinyatakan",
          kelas: String(row.kelas || "Tidak Dinyatakan").trim() || "Tidak Dinyatakan",
          total_outings: 0,
          total_duration_minutes: 0
        };
      }

      studentsMap[studentKey].total_outings += 1;
      studentsMap[studentKey].total_duration_minutes += calculateOutingDurationMinutes_(row);
    });

  const students = Object.keys(studentsMap)
    .map((studentKey) => {
      const item = studentsMap[studentKey];
      return {
        student_name: item.student_name,
        kelas: item.kelas,
        total_outings: item.total_outings,
        total_duration_minutes: item.total_duration_minutes,
        total_duration: formatOutingDuration_(item.total_duration_minutes)
      };
    })
    .sort((left, right) => (
      right.total_outings - left.total_outings ||
      left.student_name.localeCompare(right.student_name, "ms", { sensitivity: "base" })
    ));

  return {
    month: month,
    year: year,
    kelas: data.kelas || "",
    generated_at: now_(),
    students: students
  };
}

function isRecordForStudent_(row, student) {
  const studentId = normalizeText_(student && student.student_id);
  const noMatrik = normalizeText_(student && student.no_matrik);
  const rowStudentId = normalizeText_(row && row.student_id);
  const rowNoMatrik = normalizeText_(row && row.no_matrik);

  if (rowStudentId && rowNoMatrik) {
    return Boolean(studentId && noMatrik && rowStudentId === studentId && rowNoMatrik === noMatrik);
  }
  if (rowStudentId) {
    return Boolean(studentId && rowStudentId === studentId);
  }
  if (rowNoMatrik) {
    return Boolean(noMatrik && rowNoMatrik === noMatrik);
  }
  return false;
}

function isStatsRecordInYear_(row, year) {
  const dateKey = normalizeDateKey_(row.tarikh) || normalizeDateKey_(row.masa_mohon);
  return Boolean(dateKey) && Number(dateKey.split("-")[0]) === Number(year);
}

function calculateOutingDurationMinutes_(row) {
  const keluar = parseDateForSort_(row && row.masa_keluar);
  const masuk = parseDateForSort_(row && row.masa_masuk);
  if (!keluar || !masuk || masuk.getTime() <= keluar.getTime()) {
    return 0;
  }
  return Math.floor((masuk.getTime() - keluar.getTime()) / 60000);
}

function formatOutingDuration_(totalMinutes) {
  const safeMinutes = Math.max(0, Math.floor(Number(totalMinutes) || 0));
  const days = Math.floor(safeMinutes / 1440);
  const hours = Math.floor((safeMinutes % 1440) / 60);
  const minutes = safeMinutes % 60;
  const parts = [];
  if (days) parts.push(`${days} hari`);
  if (hours) parts.push(`${hours} jam`);
  if (minutes || !parts.length) parts.push(`${minutes} minit`);
  return parts.join(" ");
}

function isStatsRecordInMonth_(row, month, year) {
  const dateKey = normalizeDateKey_(row.tarikh) || normalizeDateKey_(row.masa_mohon);
  if (!dateKey) {
    return false;
  }

  const parts = dateKey.split("-");
  return Number(parts[0]) === Number(year) && Number(parts[1]) === Number(month);
}

function laterDateValue_(currentValue, nextValue) {
  if (!currentValue) {
    return nextValue || "";
  }

  if (!nextValue) {
    return currentValue;
  }

  const currentDate = parseDateForSort_(currentValue);
  const nextDate = parseDateForSort_(nextValue);
  return nextDate && currentDate && nextDate.getTime() > currentDate.getTime() ? nextValue : currentValue;
}

function parseDateForSort_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return value;
  }

  const text = String(value || "").trim();
  if (!text) {
    return null;
  }

  const parsed = new Date(text.replace(" ", "T"));
  return isNaN(parsed.getTime()) ? null : parsed;
}

function debugGetAllRequests() {
  return getRowsAsObjects_(getSheet_(SHEETS.requests));
}

function appendAuditLog(action, requestId, userRole, userName, details, entityType, entityId) {
  try {
    const record = {
      timestamp: now_(),
      action: action || "",
      request_id: requestId || "",
      user_role: userRole || "",
      user_name: userName || "",
      details: details || "",
      entity_type: entityType || "",
      entity_id: entityId || ""
    };

    appendObjectRow_(getSheet_(SHEETS.audit), HEADERS.AUDIT_LOG, record);
    return record;
  } catch (error) {
    return false;
  }
}

function getTelegramConfig_() {
  const properties = PropertiesService.getScriptProperties();
  const enabledValue = String(properties.getProperty("TELEGRAM_ENABLED") || "").trim().toLowerCase();
  const enabled = ["1", "true", "yes", "ya", "enabled", "on"].indexOf(enabledValue) !== -1;

  return {
    enabled: enabled,
    token: properties.getProperty("TELEGRAM_BOT_TOKEN") || "",
    chatId: properties.getProperty("TELEGRAM_CHAT_ID") || ""
  };
}

function sendTelegramMessage_(message) {
  const config = getTelegramConfig_();

  if (!config.enabled || !config.token || !config.chatId || !message) {
    return false;
  }

  try {
    const response = UrlFetchApp.fetch("https://api.telegram.org/bot" + config.token + "/sendMessage", {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({
        chat_id: config.chatId,
        text: message,
        disable_web_page_preview: true
      }),
      muteHttpExceptions: true
    });

    return response.getResponseCode() >= 200 && response.getResponseCode() < 300;
  } catch (error) {
    return false;
  }
}

function sendTelegramPhoto_(photoBlob, caption) {
  const config = getTelegramConfig_();
  if (!config.enabled || !config.token || !config.chatId) {
    return {
      ok: false,
      error: "Telegram belum dikonfigurasi. Hubungi pentadbir."
    };
  }

  try {
    const response = UrlFetchApp.fetch("https://api.telegram.org/bot" + config.token + "/sendPhoto", {
      method: "post",
      payload: {
        chat_id: config.chatId,
        photo: photoBlob,
        caption: caption
      },
      muteHttpExceptions: true
    });
    const responseCode = response.getResponseCode();
    let body = {};
    try {
      body = JSON.parse(response.getContentText() || "{}");
    } catch (error) {
      body = {};
    }
    const messageId = body && body.result ? body.result.message_id : "";
    if (responseCode >= 200 && responseCode < 300 && body.ok && messageId) {
      return {
        ok: true,
        messageId: messageId
      };
    }
    return {
      ok: false,
      error: "Bukti tidak dapat dihantar ke Telegram. Sila cuba lagi."
    };
  } catch (error) {
    return {
      ok: false,
      error: "Bukti tidak dapat dihantar ke Telegram. Sila cuba lagi."
    };
  }
}

function deleteTelegramMessage_(messageId) {
  const config = getTelegramConfig_();
  if (!config.enabled || !config.token || !config.chatId || !messageId) {
    return false;
  }
  try {
    const response = UrlFetchApp.fetch("https://api.telegram.org/bot" + config.token + "/deleteMessage", {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({
        chat_id: config.chatId,
        message_id: messageId
      }),
      muteHttpExceptions: true
    });
    return response.getResponseCode() >= 200 && response.getResponseCode() < 300;
  } catch (error) {
    return false;
  }
}

function buildReturnSelfieCaption_(record, selfieTime) {
  return [
    "📸 BUKTI PULANG ASRAMA",
    "",
    "Nama: " + safeTelegramCaptionValue_(record.nama),
    "No. Matrik: " + safeTelegramCaptionValue_(record.no_matrik),
    "Kelas: " + safeTelegramCaptionValue_(record.kelas),
    "Jenis: " + safeTelegramCaptionValue_(requestTypeLabel_(record.jenis_permohonan)),
    "Request ID: " + safeTelegramCaptionValue_(record.request_id),
    "Guard Masuk: " + safeTelegramCaptionValue_(record.guard_masuk_by),
    "Masa Masuk: " + safeTelegramCaptionValue_(formatTelegramDateTime_(record.masa_masuk)),
    "Masa Selfie: " + safeTelegramCaptionValue_(formatTelegramDateTime_(selfieTime))
  ].join("\n");
}

function safeTelegramCaptionValue_(value) {
  return String(value === undefined || value === null || value === "" ? "-" : value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, 300);
}

function sanitizeFilenamePart_(value) {
  const sanitized = String(value || "")
    .replace(/[^A-Za-z0-9_-]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "");
  return sanitized.slice(0, 80) || "unknown";
}

function formatTelegramDateTime_(value) {
  if (!value) {
    return "-";
  }

  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, "Asia/Kuala_Lumpur", "dd/MM/yyyy HH:mm");
  }

  const text = String(value).trim();
  const normalizedText = text.replace(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}(:\d{2})?)$/, "$1T$2+08:00");
  const date = new Date(normalizedText);

  if (!isNaN(date.getTime())) {
    return Utilities.formatDate(date, "Asia/Kuala_Lumpur", "dd/MM/yyyy HH:mm");
  }

  return text;
}

function formatTelegramDate_(value) {
  const dateKey = normalizeDateKey_(value);
  if (!dateKey) {
    return "-";
  }

  const date = new Date(dateKey + "T00:00:00+08:00");
  return isNaN(date.getTime()) ? dateKey : Utilities.formatDate(date, "Asia/Kuala_Lumpur", "dd/MM/yyyy");
}

function formatTelegramTime_(value) {
  return normalizeSheetTimeValue_(value) || "-";
}

function formatTelegramExpectedReturn_(record) {
  const dateText = formatTelegramDate_(record.tarikh_balik);
  const timeText = formatTelegramTime_(record.masa_balik_dijangka);
  if (dateText === "-" && timeText === "-") {
    return "-";
  }

  return dateText + " " + timeText;
}

function telegramTitle_(icon, text, record) {
  let prefix = "";
  if (record && record.jenis_permohonan === REQUEST_TYPE.overnight) {
    prefix = "Pulang Bermalam - ";
  }
  if (record && record.jenis_permohonan === REQUEST_TYPE.semester) {
    prefix = "CUTI SEMESTER - ";
  }
  return icon + " " + prefix + text;
}

function buildTelegramSubmitMessage_(record) {
  let title = "📌 Permohonan Outing Baru";

  if (record.jenis_permohonan === REQUEST_TYPE.weekend) {
    title = "📅 Permohonan Outing Sabtu / Ahad Baru";
  }

  if (record.jenis_permohonan === REQUEST_TYPE.emergency) {
    title = "🚨 Permohonan Kecemasan Baru";
  }

  if (record.jenis_permohonan === REQUEST_TYPE.overnight) {
    title = "🏠 Permohonan Pulang Bermalam Baru";
  }

  if (record.jenis_permohonan === REQUEST_TYPE.semester) {
    title = "🏫 Permohonan CUTI SEMESTER Baru";
  }

  return appendEOutingWardenLink_(buildTelegramStatusMessage_(title, record));
}

function studentCancellationPreviousStatusLabel_(status, record) {
  if (status === STATUS.pending) return "Menunggu Kelulusan Warden";
  if (status === STATUS.approved) return wardenApprovalStatusLabel_(record);
  return "Status Tidak Diketahui";
}

function buildTelegramStudentCancellationMessage_(record, previousStatus) {
  return [
    "🚫 PERMOHONAN DIBATALKAN PELAJAR",
    "",
    "Nama: " + (record.nama || "-"),
    "No. Matrik: " + (record.no_matrik || "-"),
    "Jenis: " + requestTypeLabel_(record.jenis_permohonan),
    "Status sebelum batal: " + studentCancellationPreviousStatusLabel_(previousStatus, record),
    "Sebab: " + (record.sebab_batal_pelajar || "-"),
    "Masa: " + formatTelegramDateTime_(record.masa_batal_pelajar)
  ].join("\n");
}

// Jenis selain blok khas dalam buildTelegramStatusMessage_ (cth CUTI_KRISMAS): papar tarikh dan waris jika diisi.
function telegramCustomTypeTimingLines_(record) {
  const handled = [REQUEST_TYPE.emergency, REQUEST_TYPE.weekend, REQUEST_TYPE.overnight, REQUEST_TYPE.semester];
  if (!record || handled.indexOf(record.jenis_permohonan) !== -1) return [];
  const lines = [];
  if (hasCellValue_(record.tarikh_balik)) {
    lines.push("Tarikh Keluar: " + formatTelegramDate_(record.tarikh));
    lines.push("Tarikh Pulang Ke Asrama: " + formatTelegramDate_(record.tarikh_balik));
    if (hasCellValue_(record.masa_balik_dijangka)) {
      lines.push("Masa Dijangka Pulang Ke Asrama: " + formatTelegramTime_(record.masa_balik_dijangka));
    }
  }
  if (hasCellValue_(record.telefon_waris)) {
    lines.push("Telefon Waris: " + restorePhoneLeadingZero_(record.telefon_waris));
    lines.push("Hubungan Waris: " + (record.hubungan_waris || "-"));
  }
  return lines;
}

function buildTelegramStatusMessage_(title, record) {
  const lines = [
    title,
    "",
    "ID: " + (record.request_id || "-"),
    "Nama: " + (record.nama || "-"),
    "No. Matrik: " + (record.no_matrik || "-"),
    "Kelas: " + (record.kelas || "-"),
    "Jenis: " + requestTypeLabel_(record.jenis_permohonan),
    "Status: " + (record.status || "-"),
    "Tujuan: " + (record.tujuan || "-"),
    "Lokasi: " + (record.lokasi || "-"),
    "Kenderaan: " + (record.jenis_kenderaan || "-")
  ];

  if (record.butiran_kenderaan) {
    lines.push("Butiran: " + record.butiran_kenderaan);
  }

  specialRequestTelegramLines_(record).forEach((line) => lines.push(line));

  if (record.masa_keluar_dirancang) {
    lines.push("Masa Dirancang Keluar: " + formatTelegramTime_(record.masa_keluar_dirancang));
  }

  const locationPinUrl = locationPinMapsUrlV248_(record);
  if (locationPinUrl) {
    lines.push("Pin Lokasi: " + locationPinUrl);
  }

  if (record.jenis_permohonan === REQUEST_TYPE.emergency) {
    lines.push("Sebab Kecemasan: " + (record.sebab_kecemasan || "-"));
    lines.push("Telefon Waris: " + (restorePhoneLeadingZero_(record.telefon_waris) || "-"));
    lines.push("Hubungan Waris: " + (record.hubungan_waris || "-"));
  }

  if (
      record.jenis_permohonan === REQUEST_TYPE.weekend ||
      record.jenis_permohonan === REQUEST_TYPE.overnight ||
      record.jenis_permohonan === REQUEST_TYPE.semester
      ) {

    if (record.jenis_permohonan === REQUEST_TYPE.semester) {
      lines.push("Tarikh Keluar: " + formatTelegramDate_(record.tarikh));
    }
    lines.push("Tarikh Pulang Ke Asrama: " + formatTelegramDate_(record.tarikh_balik));
    lines.push("Masa Dijangka Pulang Ke Asrama: " + formatTelegramTime_(record.masa_balik_dijangka));
    lines.push("Pulang ke asrama dijangka: " + formatTelegramExpectedReturn_(record));
    lines.push("Telefon Waris: " + (restorePhoneLeadingZero_(record.telefon_waris) || "-"));
    lines.push("Hubungan Waris: " + (record.hubungan_waris || "-"));
  }

  telegramCustomTypeTimingLines_(record).forEach((line) => lines.push(line));

  if (record.warden_approve_by) {
    lines.push(wardenApprovalActorLabel_(record) + ": " + record.warden_approve_by);
  }

  if (record.status === STATUS.rejected && record.catatan) {
    lines.push("❌ Sebab Ditolak: " + record.catatan);
  }

  if (record.guard_keluar_by) {
    lines.push("Guard Keluar: " + record.guard_keluar_by);
  }

  if (record.guard_masuk_by) {
    lines.push("Guard Masuk: " + record.guard_masuk_by);
  }

  if (record.lewat) {
    lines.push("Lewat: " + record.lewat);
  }

  lines.push("");
  lines.push("Masa Mohon: " + formatTelegramDateTime_(record.masa_mohon));
  lines.push("Masa Approve/Tolak: " + formatTelegramDateTime_(record.masa_approve));
  lines.push("Masa Keluar: " + formatTelegramDateTime_(record.masa_keluar));
  lines.push("Masa Masuk: " + formatTelegramDateTime_(record.masa_masuk));

  return lines.join("\n");
}

function requestTypeLabel_(requestType) {
  const configuredLabel = typeof getConfigDrivenRequestTypeLabelV220_ === "function"
    ? getConfigDrivenRequestTypeLabelV220_(requestType)
    : "";
  if (configuredLabel) return configuredLabel;
  if (requestType === REQUEST_TYPE.normal) return "Outing Biasa";
  if (requestType === REQUEST_TYPE.weekend) return "Outing Sabtu / Ahad";
  if (requestType === REQUEST_TYPE.emergency) return "Kecemasan";
  if (requestType === REQUEST_TYPE.overnight) return "Pulang Bermalam";
  if (requestType === REQUEST_TYPE.semester) return "CUTI SEMESTER";
  return requestType || "-";
}

function getConfigDrivenRequestTypeLabelV220_(requestType) {
  if (typeof PropertiesService === "undefined" || !isOutingConfigV2Enabled_()) return "";
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEETS.outingTypes);
    if (!sheet) return "";
    const found = findOutingTypeRowByCode_(sheet, requestType);
    return found ? String(found.record.display_name || "").trim() : "";
  } catch (error) {
    return "";
  }
}

function testTelegramNotification() {
  return sendTelegramMessage_("✅ Ujian Telegram eOuting ITU berjaya.");
}

function jsonResponse(data) {
  const response = {
    ok: true,
    data: data
  };

  return ContentService
    .createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

function errorResponse(message) {
  const response = {
    ok: false,
    error: message || "Unknown error."
  };

  return ContentService
    .createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSheet_(name) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  return spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
}

function getRowsAsObjects_(sheet) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) {
    return [];
  }

  const headers = values[0].map((header) => String(header).trim());
  return values.slice(1)
    .filter((row) => row.some((cell) => cell !== ""))
    .map((row) => {
      const object = {};
      headers.forEach((header, index) => {
        if (!header) return; // lajur tanpa tajuk
        object[header] = SHEET_TIME_ONLY_FIELDS.indexOf(header) !== -1
          ? normalizeSheetTimeValue_(row[index])
          : row[index];
      });
      return object;
    });
}

// Teks yang bermula seperti formula disimpan sebagai teks biasa.
function toSafeCellValue_(value) {
  if (typeof value !== "string") return value;
  return /^\s*(?:[=@]|[+\-](?!\d+$))/.test(value) ? "'" + value : value;
}

function appendObjectRow_(sheet, headers, object) {
  ensureHeaders_(sheet, headers);
  const actualHeaders = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1))
    .getValues()[0]
    .map((header) => String(header).trim());
  const row = actualHeaders.map((header) => object[header] !== undefined ? toSafeCellValue_(object[header]) : "");
  sheet.appendRow(row);
}

function findRowByRequestId_(requestId) {
  const sheet = getSheet_(SHEETS.requests);
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) {
    return null;
  }

  const headers = values[0].map((header) => String(header).trim());
  const requestIdIndex = headers.indexOf("request_id");
  if (requestIdIndex === -1) {
    return null;
  }

  for (let i = 1; i < values.length; i += 1) {
    if (String(values[i][requestIdIndex]) === String(requestId)) {
      const record = {};
      headers.forEach((header, index) => {
        record[header] = SHEET_TIME_ONLY_FIELDS.indexOf(header) !== -1
          ? normalizeSheetTimeValue_(values[i][index])
          : values[i][index];
      });
      return {
        sheet: sheet,
        rowNumber: i + 1,
        record: record
      };
    }
  }

  return null;
}

function updateRowByHeaders_(sheet, rowNumber, updates) {
  const lastColumn = sheet.getLastColumn();
  const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0].map((header) => String(header).trim());

  Object.keys(updates).forEach((key) => {
    const columnIndex = headers.indexOf(key);
    if (columnIndex !== -1) {
      const range = sheet.getRange(rowNumber, columnIndex + 1);
      if (updates[key] === "") {
        range.clearContent();
      } else {
        range.setValue(toSafeCellValue_(updates[key]));
      }
    }
  });
}

function normalizeText_(value) {
  return String(value || "").trim().toLowerCase();
}

function hasCellValue_(value) {
  return value !== null && value !== undefined && String(value).trim() !== "";
}

function now_() {
  return Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyy-MM-dd HH:mm:ss");
}

function formatDate_(date) {
  return Utilities.formatDate(date, "Asia/Kuala_Lumpur", "yyyy-MM-dd");
}

function normalizeDateKey_(value) {
  if (!value) {
    return "";
  }

  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return formatDate_(value);
  }

  const text = String(value).trim();
  // Date yang melalui JSON/cache menjadi UTC; tukar semula ke tarikh Malaysia.
  if (/^\d{4}-\d{2}-\d{2}T.*Z$/.test(text)) {
    const utcDate = new Date(text);
    if (!isNaN(utcDate.getTime())) return formatDate_(utcDate);
  }
  const isoDateMatch = text.match(/^(\d{4}-\d{2}-\d{2})/);

  if (isoDateMatch) {
    return isoDateMatch[1];
  }

  const parsedDate = new Date(text);
  if (!isNaN(parsedDate.getTime())) {
    return formatDate_(parsedDate);
  }

  return "";
}

function getDayName_(date) {
  const dayNames = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
  return dayNames[date.getDay()];
}

function isOutingBiasaOpen_(date) {
  const day = date.getDay();
  const hour = Number(Utilities.formatDate(date, "Asia/Kuala_Lumpur", "H"));
  const isTuesdayOrWednesday = day === 2 || day === 3;
  return isTuesdayOrWednesday && hour >= 17;
}

function validateOvernightRequest_(payload, keluarDate) {
  const returnDateKey = normalizeDateKey_(payload.tarikh_balik);
  const expectedReturnTime = String(payload.masa_balik_dijangka || "").trim();
  const keluarDateKey = formatDate_(keluarDate);

  if (!returnDateKey || !expectedReturnTime) {
    throw new Error("Tarikh Pulang Ke Asrama dan Masa Dijangka Pulang Ke Asrama diperlukan untuk Pulang Bermalam.");
  }

  if (returnDateKey < keluarDateKey) {
    throw new Error("Tarikh Pulang Ke Asrama tidak boleh lebih awal daripada tarikh keluar.");
  }

  if (!/^\d{2}:\d{2}/.test(expectedReturnTime)) {
    throw new Error("Masa Dijangka Pulang Ke Asrama tidak sah.");
  }

}

function validateSemesterRequest_(payload, now) {
  const leaveDateKey = normalizeDateKey_(payload.tarikh) || formatDate_(now);
  const returnDateKey = normalizeDateKey_(payload.tarikh_balik);
  const expectedReturnTime = String(payload.masa_balik_dijangka || "").trim();

  if (!returnDateKey) {
    throw new Error("Tarikh Pulang Ke Asrama diperlukan untuk Cuti Semester.");
  }

  if (!expectedReturnTime) {
    throw new Error("Masa Dijangka Pulang Ke Asrama diperlukan untuk Cuti Semester.");
  }

  if (!/^\d{2}:\d{2}/.test(expectedReturnTime)) {
    throw new Error("Masa Dijangka Pulang Ke Asrama tidak sah.");
  }

  if (returnDateKey < leaveDateKey) {
    throw new Error("Tarikh Pulang Ke Asrama tidak boleh lebih awal daripada tarikh keluar.");
  }

  if (!normalizeText_(payload.lokasi || payload.location)) {
    throw new Error("Alamat / destinasi semasa cuti diperlukan.");
  }

  if (!normalizeText_(payload.telefon_waris)) {
    throw new Error("Telefon waris diperlukan untuk Cuti Semester.");
  }
}

function isLate_(date) {
  const hour = Number(Utilities.formatDate(date, "Asia/Kuala_Lumpur", "H"));
  const minute = Number(Utilities.formatDate(date, "Asia/Kuala_Lumpur", "m"));
  return hour > 22 || (hour === 22 && minute > 0);
}

function isLegacyDailyReturnType_(requestType) {
  return requestType === REQUEST_TYPE.normal ||
    requestType === REQUEST_TYPE.emergency ||
    requestType === REQUEST_TYPE.weekend;
}

function isValidMalaysiaDateKey_(dateKey) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateKey || ""))) return false;
  const date = new Date(String(dateKey) + "T00:00:00+08:00");
  return !isNaN(date.getTime()) &&
    Utilities.formatDate(date, "Asia/Kuala_Lumpur", "yyyy-MM-dd") === dateKey;
}

function formatOperationalUrgencyTimestamp_(date) {
  if (Object.prototype.toString.call(date) !== "[object Date]" || isNaN(date.getTime())) return null;
  return Utilities.formatDate(date, "Asia/Kuala_Lumpur", "yyyy-MM-dd'T'HH:mm:ss") + "+08:00";
}

function invalidExpectedReturnTarget_(reasonCode, options) {
  const details = options || {};
  return {
    valid: false,
    expected_return_at: null,
    target_ms: null,
    reason_code: reasonCode,
    used_date_fallback: Boolean(details.used_date_fallback),
    used_time_fallback: Boolean(details.used_time_fallback)
  };
}

function resolveExpectedReturnTarget_(record) {
  const row = record || {};
  const legacyDaily = isLegacyDailyReturnType_(row.jenis_permohonan);
  const rawReturnDate = hasCellValue_(row.tarikh_balik) ? row.tarikh_balik : "";
  let returnDateKey = normalizeDateKey_(rawReturnDate);
  let usedDateFallback = false;

  if (rawReturnDate && (!returnDateKey || !isValidMalaysiaDateKey_(returnDateKey))) {
    return invalidExpectedReturnTarget_("INVALID_EXPECTED_RETURN_DATE");
  }
  if (!returnDateKey) {
    if (!legacyDaily) {
      return invalidExpectedReturnTarget_("MISSING_EXPECTED_RETURN_DATE");
    }
    returnDateKey = normalizeDateKey_(row.tarikh);
    usedDateFallback = true;
    if (!returnDateKey) {
      return invalidExpectedReturnTarget_("MISSING_EXPECTED_RETURN_DATE", {
        used_date_fallback: true
      });
    }
    if (!isValidMalaysiaDateKey_(returnDateKey)) {
      return invalidExpectedReturnTarget_("INVALID_EXPECTED_RETURN_DATE", {
        used_date_fallback: true
      });
    }
  }

  const rawReturnTime = hasCellValue_(row.masa_balik_dijangka) ? row.masa_balik_dijangka : "";
  let returnTime = normalizeSheetTimeValue_(rawReturnTime);
  let usedTimeFallback = false;
  if (rawReturnTime && !returnTime) {
    return invalidExpectedReturnTarget_("INVALID_EXPECTED_RETURN_TIME", {
      used_date_fallback: usedDateFallback
    });
  }
  if (!returnTime) {
    // Jenis custom (cth KLINIK) yang ada tarikh tetapi tiada masa ikut had asrama 10:00 malam.
    if (row.jenis_permohonan === REQUEST_TYPE.overnight || row.jenis_permohonan === REQUEST_TYPE.semester) {
      return invalidExpectedReturnTarget_("MISSING_EXPECTED_RETURN_TIME", {
        used_date_fallback: usedDateFallback
      });
    }
    returnTime = "22:00";
    usedTimeFallback = true;
  }

  const expectedReturnAt = returnDateKey + "T" + returnTime + ":00+08:00";
  const target = new Date(expectedReturnAt);
  if (isNaN(target.getTime()) ||
      Utilities.formatDate(target, "Asia/Kuala_Lumpur", "yyyy-MM-dd") !== returnDateKey ||
      Utilities.formatDate(target, "Asia/Kuala_Lumpur", "HH:mm") !== returnTime) {
    return invalidExpectedReturnTarget_("INVALID_EXPECTED_RETURN", {
      used_date_fallback: usedDateFallback,
      used_time_fallback: usedTimeFallback
    });
  }

  return {
    valid: true,
    expected_return_at: expectedReturnAt,
    target_ms: target.getTime(),
    reason_code: "",
    used_date_fallback: usedDateFallback,
    used_time_fallback: usedTimeFallback
  };
}

function getOperationalUrgency_(record, now) {
  const evaluatedAt = formatOperationalUrgencyTimestamp_(now);
  const status = String(record && record.status || "").trim();
  if (status !== STATUS.out) {
    return {
      applicable: false,
      state: null,
      severity_rank: 0,
      expected_return_at: null,
      evaluated_at: evaluatedAt,
      minutes_to_due: null,
      minutes_late: null,
      next_transition_at: null,
      timing_valid: false,
      reason_code: "NOT_APPLICABLE",
      needs_review: false,
      next_action_code: "NONE"
    };
  }

  const target = resolveExpectedReturnTarget_(record);
  if (!target.valid || !evaluatedAt) {
    return {
      applicable: true,
      state: null,
      severity_rank: 0,
      expected_return_at: null,
      evaluated_at: evaluatedAt,
      minutes_to_due: null,
      minutes_late: null,
      next_transition_at: null,
      timing_valid: false,
      reason_code: target.reason_code || "INVALID_EXPECTED_RETURN",
      needs_review: true,
      next_action_code: "REVIEW_TIMING"
    };
  }

  const differenceMs = target.target_ms - now.getTime();
  const lateMs = Math.max(0, -differenceMs);
  const minutesToDue = Math.max(0, differenceMs) / 60000;
  const minutesLate = lateMs / 60000;
  let state = "NORMAL";
  let nextActionCode = "NONE";
  let nextTransitionAt = new Date(target.target_ms - OPERATIONAL_URGENCY.thresholdsMs.dueSoon);

  if (differenceMs <= OPERATIONAL_URGENCY.thresholdsMs.dueSoon && differenceMs >= 0) {
    state = "DUE_SOON";
    nextActionCode = "PREPARE_RETURN";
    nextTransitionAt = new Date(target.target_ms);
  } else if (lateMs > 0 && lateMs < OPERATIONAL_URGENCY.thresholdsMs.critical) {
    state = "LATE";
    nextActionCode = "RETURN_NOW";
    nextTransitionAt = new Date(target.target_ms + OPERATIONAL_URGENCY.thresholdsMs.critical);
  } else if (lateMs >= OPERATIONAL_URGENCY.thresholdsMs.critical &&
      lateMs < OPERATIONAL_URGENCY.thresholdsMs.actionRequired) {
    state = "CRITICAL";
    nextActionCode = "FOLLOW_UP";
    nextTransitionAt = new Date(target.target_ms + OPERATIONAL_URGENCY.thresholdsMs.actionRequired);
  } else if (lateMs >= OPERATIONAL_URGENCY.thresholdsMs.actionRequired) {
    state = "ACTION_REQUIRED";
    nextActionCode = "ACTION_REQUIRED";
    nextTransitionAt = null;
  }

  return {
    applicable: true,
    state: state,
    severity_rank: OPERATIONAL_URGENCY.severityRank[state],
    expected_return_at: target.expected_return_at,
    evaluated_at: evaluatedAt,
    minutes_to_due: minutesToDue,
    minutes_late: minutesLate,
    next_transition_at: nextTransitionAt ? formatOperationalUrgencyTimestamp_(nextTransitionAt) : null,
    timing_valid: true,
    reason_code: "",
    needs_review: false,
    next_action_code: nextActionCode
  };
}

function normalizeReturnNotificationScanNow_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return new Date(value.getTime());
  }
  if (value !== undefined && value !== null && String(value).trim()) {
    const parsed = new Date(String(value).trim());
    if (!isNaN(parsed.getTime())) return parsed;
    throw new Error("Masa scan operational notification tidak sah.");
  }
  return new Date();
}

function getReturnNotificationStageConfig_(state) {
  return RETURN_OPERATIONAL_NOTIFICATIONS.stages.find(function (stage) {
    return stage.state === state;
  }) || null;
}

function getReturnNotificationAuditKeys_(auditRows) {
  const keys = {};
  (auditRows || []).forEach(function (row) {
    const requestId = String(row && row.request_id || "").trim();
    const action = String(row && row.action || "").trim();
    if (requestId && action) keys[action + "\n" + requestId] = true;
  });
  return keys;
}

function compareReturnNotificationCandidates_(stage, left, right) {
  if (stage === "DUE_SOON") {
    const leftTarget = new Date(left.urgency.expected_return_at).getTime();
    const rightTarget = new Date(right.urgency.expected_return_at).getTime();
    if (leftTarget !== rightTarget) return leftTarget - rightTarget;
  } else {
    const leftLate = Number(left.urgency.minutes_late) || 0;
    const rightLate = Number(right.urgency.minutes_late) || 0;
    if (leftLate !== rightLate) return rightLate - leftLate;
  }
  const leftRequestId = String(left.request_id);
  const rightRequestId = String(right.request_id);
  if (leftRequestId < rightRequestId) return -1;
  if (leftRequestId > rightRequestId) return 1;
  return left.source_index - right.source_index;
}

function collectReturnNotificationCandidates_(records, auditRows, now) {
  const auditKeys = getReturnNotificationAuditKeys_(auditRows);
  const candidatesByStage = {};
  RETURN_OPERATIONAL_NOTIFICATIONS.stages.forEach(function (stage) {
    candidatesByStage[stage.state] = [];
  });
  const skipped = [];
  const seenRequestIds = {};

  (records || []).forEach(function (record, sourceIndex) {
    const requestId = String(record && record.request_id || "").trim();
    if (!requestId) {
      skipped.push({ request_id: "", reason: "MISSING_REQUEST_ID" });
      return;
    }
    if (seenRequestIds[requestId]) {
      skipped.push({ request_id: requestId, reason: "DUPLICATE_REQUEST_ID" });
      return;
    }
    seenRequestIds[requestId] = true;

    const urgency = getOperationalUrgency_(record, now);
    if (String(record && record.status || "").trim() !== STATUS.out || !urgency.applicable) {
      skipped.push({ request_id: requestId, reason: "LIFECYCLE_NOT_ELIGIBLE" });
      return;
    }
    if (!urgency.timing_valid || urgency.needs_review || !urgency.expected_return_at) {
      skipped.push({ request_id: requestId, reason: "TIMING_REVIEW_REQUIRED" });
      return;
    }

    const stage = getReturnNotificationStageConfig_(urgency.state);
    if (!stage) {
      skipped.push({ request_id: requestId, reason: "STATE_NOT_ELIGIBLE" });
      return;
    }
    if (auditKeys[stage.auditEvent + "\n" + requestId]) {
      skipped.push({ request_id: requestId, reason: "ALREADY_SENT", stage: stage.state });
      return;
    }

    candidatesByStage[stage.state].push({
      request_id: requestId,
      record: record,
      urgency: urgency,
      source_index: sourceIndex
    });
  });

  RETURN_OPERATIONAL_NOTIFICATIONS.stages.forEach(function (stage) {
    candidatesByStage[stage.state].sort(function (left, right) {
      return compareReturnNotificationCandidates_(stage.state, left, right);
    });
  });

  return { candidates_by_stage: candidatesByStage, skipped: skipped };
}

function safeReturnNotificationText_(value) {
  return String(value === undefined || value === null || value === "" ? "Pelajar" : value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120) || "Pelajar";
}

function formatReturnNotificationExpectedTime_(expectedReturnAt) {
  const match = String(expectedReturnAt || "").match(/T(\d{2}):(\d{2})/);
  if (!match) return "waktu tidak tersedia";
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  return (hour % 12 || 12) + ":" + match[2] + " " + getMalayDaypartLabel_(hour, minute).toLowerCase();
}

function formatReturnNotificationLateDuration_(minutesLate) {
  return formatOutingDuration_(Math.max(0, Math.floor(Number(minutesLate) || 0)));
}

function buildReturnNotificationMessage_(stage, candidates) {
  const count = candidates.length;
  let title = "";
  let summary = "";
  let footer = "";

  if (stage === "DUE_SOON") {
    title = "⏰ PERINGATAN WAKTU PULANG";
    summary = count + " pelajar dijangka pulang dalam tempoh 30 minit.";
    footer = "Sila pastikan pelajar bersedia untuk kembali mengikut waktu yang ditetapkan.";
  } else if (stage === "CRITICAL") {
    title = "⚠️ PELAJAR LEWAT — PERLU SUSULAN";
    summary = count + " pelajar telah lewat 30 minit atau lebih.";
    footer = "Sila buat semakan dan susulan segera.";
  } else if (stage === "ACTION_REQUIRED") {
    title = "🚨 TINDAKAN SEGERA DIPERLUKAN";
    summary = count + " pelajar telah lewat 60 minit atau lebih.";
    footer = "Sila hubungi Warden/HEP dan sahkan status pelajar dengan segera.";
  } else {
    throw new Error("Stage operational notification tidak dikenali.");
  }

  const lines = candidates.map(function (candidate) {
    const name = safeReturnNotificationText_(candidate.record && candidate.record.nama);
    if (stage === "DUE_SOON") {
      return "• " + name + " — " + formatReturnNotificationExpectedTime_(candidate.urgency.expected_return_at);
    }
    return "• " + name + " — lewat " + formatReturnNotificationLateDuration_(candidate.urgency.minutes_late);
  });

  return appendEOutingWardenLink_([title, "", summary, ""].concat(lines, ["", footer]).join("\n"));
}

function buildReturnNotificationBatches_(stage, candidates) {
  const groups = [];
  let current = [];
  (candidates || []).forEach(function (candidate) {
    const proposed = current.concat([candidate]);
    const proposedMessage = buildReturnNotificationMessage_(stage, proposed);
    if (current.length && (
      proposed.length > RETURN_OPERATIONAL_NOTIFICATIONS.maxRecordsPerBatch ||
      proposedMessage.length > RETURN_OPERATIONAL_NOTIFICATIONS.maxMessageLength
    )) {
      groups.push(current);
      current = [candidate];
    } else {
      current = proposed;
    }
  });
  if (current.length) groups.push(current);

  return groups.map(function (group, index) {
    return {
      batch_id: stage + "-" + (index + 1),
      request_ids: group.map(function (candidate) { return candidate.request_id; }),
      candidates: group,
      message: buildReturnNotificationMessage_(stage, group)
    };
  });
}

function scanReturnOperationalNotifications_(options) {
  const config = options || {};
  const dryRun = config.dryRun === true;
  const scanNow = normalizeReturnNotificationScanNow_(config.now);

  return withScriptLock_(function () {
    const records = getTodayRecordRows_();
    const auditRows = getRowsAsObjects_(getSheet_(SHEETS.audit));
    const collected = collectReturnNotificationCandidates_(records, auditRows, scanNow);
    const result = {
      dry_run: dryRun,
      evaluated_at: formatOperationalUrgencyTimestamp_(scanNow),
      eligible_request_ids: [],
      stages: [],
      skipped: collected.skipped,
      sent_batch_count: 0,
      failed_batch_count: 0,
      audit_written_count: 0,
      audit_failed_count: 0,
      exactly_once_limitation: "Telegram success and AUDIT_LOG write are not one external transaction; an audit-write failure can permit a later duplicate retry."
    };

    RETURN_OPERATIONAL_NOTIFICATIONS.stages.forEach(function (stageConfig) {
      const candidates = collected.candidates_by_stage[stageConfig.state];
      const batches = buildReturnNotificationBatches_(stageConfig.state, candidates);
      const stageResult = {
        stage: stageConfig.state,
        audit_event: stageConfig.auditEvent,
        candidate_request_ids: candidates.map(function (candidate) { return candidate.request_id; }),
        batch_count: batches.length,
        batches: []
      };
      result.eligible_request_ids = result.eligible_request_ids.concat(stageResult.candidate_request_ids);

      batches.forEach(function (batch) {
        const batchResult = {
          batch_id: batch.batch_id,
          request_ids: batch.request_ids,
          message: batch.message,
          status: dryRun ? "PREVIEW" : "PENDING",
          audit_written_request_ids: [],
          audit_failed_request_ids: []
        };
        if (!dryRun) {
          let sent = false;
          try {
            sent = sendTelegramMessage_(batch.message) === true;
          } catch (error) {
            sent = false;
          }
          if (!sent) {
            batchResult.status = "SEND_FAILED";
            result.failed_batch_count += 1;
          } else {
            result.sent_batch_count += 1;
            // Telegram and Google Sheets cannot form one transaction. Audit only after
            // send success gives practical idempotency, but an audit failure can still
            // allow a later retry to duplicate an already-delivered Telegram message.
            batch.candidates.forEach(function (candidate) {
              let auditRecord = false;
              try {
                auditRecord = appendAuditLog(
                  stageConfig.auditEvent,
                  candidate.request_id,
                  "System",
                  "RETURN_NOTIFICATION_SCANNER",
                  JSON.stringify({
                    stage: stageConfig.state,
                    expected_return_at: candidate.urgency.expected_return_at,
                    evaluated_at: result.evaluated_at,
                    batch_id: batch.batch_id
                  }),
                  "OUTING_REQUEST",
                  candidate.request_id
                );
              } catch (error) {
                auditRecord = false;
              }
              if (auditRecord) {
                batchResult.audit_written_request_ids.push(candidate.request_id);
                result.audit_written_count += 1;
              } else {
                batchResult.audit_failed_request_ids.push(candidate.request_id);
                result.audit_failed_count += 1;
              }
            });
            batchResult.status = batchResult.audit_failed_request_ids.length ? "SENT_AUDIT_PARTIAL" : "SENT";
          }
        }
        stageResult.batches.push(batchResult);
      });
      result.stages.push(stageResult);
    });

    return result;
  }, "Scan operational notification sedang diproses. Sila cuba sebentar lagi.");
}

function runReturnOperationalNotificationsDryRun() {
  return scanReturnOperationalNotifications_({ dryRun: true });
}

// Pasang sekali: jalankan dalam editor GAS. Tepat satu trigger lima minit bagi projek ini.
function installReturnNotificationTrigger() {
  ScriptApp.getProjectTriggers()
    .filter((trigger) => trigger.getHandlerFunction() === "scanReturnOperationalNotifications_")
    .forEach((trigger) => ScriptApp.deleteTrigger(trigger));
  ScriptApp.newTrigger("scanReturnOperationalNotifications_").timeBased().everyMinutes(5).create();
  return "Trigger notifikasi waktu pulang setiap 5 minit dipasang.";
}

function isOperationalUrgencyLate_(urgency) {
  return Boolean(urgency && urgency.timing_valid && urgency.severity_rank >= 2);
}

function determineHistoricalLateValue_(record, actualReturn) {
  const target = resolveExpectedReturnTarget_(record);
  const requestType = record && record.jenis_permohonan;
  if (!target.valid && target.reason_code === "MISSING_EXPECTED_RETURN_DATE" &&
      requestType !== REQUEST_TYPE.overnight && requestType !== REQUEST_TYPE.semester) {
    // Borang jenis ini tidak meminta tarikh balik: jangan rekod pelajar sebagai lewat.
    return "";
  }
  if (!target.valid) {
    // A false negative is less safe than a reviewable conservative late flag.
    return "Ya";
  }
  return actualReturn.getTime() > target.target_ms ? "Ya" : "Tidak";
}

function isHostelReturnRequest_(record) {
  return record &&
    (
      record.jenis_permohonan === REQUEST_TYPE.weekend ||
      record.jenis_permohonan === REQUEST_TYPE.overnight ||
      record.jenis_permohonan === REQUEST_TYPE.semester
    );
}

function isHostelReturnLate_(date, record) {
  const target = resolveExpectedReturnTarget_(record);
  return target.valid && date.getTime() > target.target_ms;
}

function isOvernightLate_(date, record) {
  return isHostelReturnLate_(date, record);
}

function getDayNameFromDateKey_(dateKey) {
  const normalizedDateKey = normalizeDateKey_(dateKey);
  if (!normalizedDateKey) {
    return "";
  }

  return getDayName_(new Date(normalizedDateKey + "T00:00:00+08:00"));
}

function ensureHeaders_(sheet, headers) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    return;
  }

  const currentHeaders = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1))
    .getValues()[0]
    .map((header) => String(header).trim());

  const isHeaderBlank = currentHeaders.every((header) => header === "");
  if (isHeaderBlank) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    return;
  }

  const missingHeaders = headers.filter((header) => currentHeaders.indexOf(header) === -1);
  if (missingHeaders.length > 0) {
    let lastHeaderIndex = -1;
    currentHeaders.forEach((header, index) => {
      if (header !== "") {
        lastHeaderIndex = index;
      }
    });
    sheet.getRange(1, lastHeaderIndex + 2, 1, missingHeaders.length).setValues([missingHeaders]);
  }
}

const STUDENT_CONFIG_CODE_PATTERN_V240 = /^[A-Z][A-Z0-9_]{1,31}$/;
const STUDENT_GROUP_SEEDS_V240 = [
  { group_code: "A2", display_name: "A2", institution_required: false, active: true, sort_order: 10 },
  { group_code: "A3", display_name: "A3", institution_required: false, active: true, sort_order: 20 },
  { group_code: "LI", display_name: "LI", institution_required: true, active: true, sort_order: 30 }
];
const LI_INSTITUTION_SEEDS_V240 = [
  { institution_code: "UMK", display_name: "UMK", active: true, sort_order: 10 },
  { institution_code: "UPM", display_name: "UPM", active: true, sort_order: 20 }
];

function setupStudentGroupConfigV240() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const existingStudentGroupsSheet = spreadsheet.getSheetByName(SHEETS.studentGroups);
  const existingLiInstitutionsSheet = spreadsheet.getSheetByName(SHEETS.liInstitutions);
  const existingStudentsSheet = spreadsheet.getSheetByName(SHEETS.students);
  const sheetsCreated = [];
  if (!existingStudentGroupsSheet) sheetsCreated.push(SHEETS.studentGroups);
  if (!existingLiInstitutionsSheet) sheetsCreated.push(SHEETS.liInstitutions);
  if (!existingStudentsSheet) sheetsCreated.push(SHEETS.students);

  const studentGroupsSheet = existingStudentGroupsSheet || spreadsheet.insertSheet(SHEETS.studentGroups);
  const liInstitutionsSheet = existingLiInstitutionsSheet || spreadsheet.insertSheet(SHEETS.liInstitutions);
  const studentsSheet = existingStudentsSheet || spreadsheet.insertSheet(SHEETS.students);
  const headersAdded = {};
  headersAdded[SHEETS.studentGroups] = getMissingSheetHeadersV240_(studentGroupsSheet, HEADERS.STUDENT_GROUPS);
  headersAdded[SHEETS.liInstitutions] = getMissingSheetHeadersV240_(liInstitutionsSheet, HEADERS.LI_INSTITUTIONS);
  headersAdded[SHEETS.students] = getMissingSheetHeadersV240_(studentsSheet, STUDENT_HEADERS_V240);
  const existingGroupRows = getRowsAsObjects_(studentGroupsSheet).length;
  const existingInstitutionRows = getRowsAsObjects_(liInstitutionsSheet).length;
  const existingStudentRows = getRowsAsObjects_(studentsSheet).length;

  ensureHeaders_(studentGroupsSheet, HEADERS.STUDENT_GROUPS);
  ensureHeaders_(liInstitutionsSheet, HEADERS.LI_INSTITUTIONS);
  ensureHeaders_(studentsSheet, STUDENT_HEADERS_V240);

  [studentGroupsSheet, liInstitutionsSheet, studentsSheet].forEach((sheet) => {
    try {
      sheet.setFrozenRows(1);
    } catch (error) {
      // Freezing is only a setup convenience and must not affect idempotency.
    }
  });

  const properties = PropertiesService.getScriptProperties();
  const existingFlagValue = properties.getProperty(STUDENT_GROUP_CONFIG_PROPERTY);
  const flagCreatedAsFalse = existingFlagValue === null;
  if (flagCreatedAsFalse) {
    properties.setProperty(STUDENT_GROUP_CONFIG_PROPERTY, "false");
  }

  const timestamp = now_();
  const createdBy = "SYSTEM_MIGRATION_V2.4";
  const createdGroupCodes = seedStudentConfigRowsV240_(
    studentGroupsSheet,
    HEADERS.STUDENT_GROUPS,
    "group_code",
    STUDENT_GROUP_SEEDS_V240,
    timestamp,
    createdBy
  );
  const createdInstitutionCodes = seedStudentConfigRowsV240_(
    liInstitutionsSheet,
    HEADERS.LI_INSTITUTIONS,
    "institution_code",
    LI_INSTITUTION_SEEDS_V240,
    timestamp,
    createdBy
  );

  return {
    ok: true,
    sheets: [SHEETS.studentGroups, SHEETS.liInstitutions, SHEETS.students],
    sheets_created: sheetsCreated,
    headers_added: headersAdded,
    seeds_added: {
      student_groups: createdGroupCodes,
      li_institutions: createdInstitutionCodes
    },
    existing_preserved: {
      student_group_rows: existingGroupRows,
      li_institution_rows: existingInstitutionRows,
      student_rows: existingStudentRows
    },
    flag_created_as_false: flagCreatedAsFalse,
    flag_existing_value: existingFlagValue,
    flag_effective_value: properties.getProperty(STUDENT_GROUP_CONFIG_PROPERTY),
    students_rows_untouched: getRowsAsObjects_(studentsSheet).length === existingStudentRows,
    migration_run: false,
    created_group_codes: createdGroupCodes,
    created_institution_codes: createdInstitutionCodes,
    student_group_config_enabled: isStudentGroupConfigEnabledV240_()
  };
}

function getMissingSheetHeadersV240_(sheet, requiredHeaders) {
  const currentHeaders = getSheetHeadersV240_(sheet);
  if (!currentHeaders.length || currentHeaders.every((header) => header === "")) {
    return requiredHeaders.slice();
  }
  return requiredHeaders.filter((header) => currentHeaders.indexOf(header) === -1);
}

function seedStudentConfigRowsV240_(sheet, headers, codeField, seeds, timestamp, createdBy) {
  const existingCodes = {};
  getRowsAsObjects_(sheet).forEach((row) => {
    const code = String(row[codeField] || "").trim().toUpperCase();
    if (code) {
      existingCodes[code] = true;
    }
  });

  const createdCodes = [];
  seeds.forEach((seed) => {
    const code = String(seed[codeField] || "").trim().toUpperCase();
    if (existingCodes[code]) {
      return;
    }
    const record = Object.assign({}, seed, {
      config_version: 1,
      created_at: timestamp,
      created_by: createdBy,
      updated_at: timestamp,
      updated_by: createdBy
    });
    appendObjectRow_(sheet, headers, record);
    existingCodes[code] = true;
    createdCodes.push(code);
  });
  return createdCodes;
}

function isStudentGroupConfigEnabledV240_() {
  const value = PropertiesService.getScriptProperties().getProperty(STUDENT_GROUP_CONFIG_PROPERTY);
  return String(value || "").trim().toLowerCase() === "true";
}

function normalizeStudentConfigCodeV240_(value, fieldName) {
  const code = String(value === undefined || value === null ? "" : value).trim().toUpperCase();
  if (!STUDENT_CONFIG_CODE_PATTERN_V240.test(code)) {
    throw new Error((fieldName || "code") + " mesti 2-32 aksara A-Z, 0-9 atau garis bawah dan bermula dengan huruf.");
  }
  return code;
}

function normalizeStudentGroupCodeV240_(value) {
  return normalizeStudentConfigCodeV240_(value, "group_code");
}

function normalizeLiInstitutionCodeV240_(value) {
  return normalizeStudentConfigCodeV240_(value, "institution_code");
}

function normalizeStudentConfigDisplayNameV240_(value, fieldName) {
  const displayName = String(value === undefined || value === null ? "" : value).trim();
  if (!displayName || displayName.length > 100 || /[\u0000-\u001F\u007F]/.test(displayName)) {
    throw new Error((fieldName || "display_name") + " mesti teks selamat antara 1 hingga 100 aksara.");
  }
  return displayName;
}

function normalizeStudentConfigSortOrderV240_(value) {
  const sortOrder = Number(value);
  if (!Number.isInteger(sortOrder) || sortOrder < 1) {
    throw new Error("sort_order mesti nombor bulat positif.");
  }
  return sortOrder;
}

function normalizeStudentConfigVersionV240_(value) {
  const configVersion = Number(value);
  if (!Number.isInteger(configVersion) || configVersion < 1) {
    throw new Error("config_version mesti nombor bulat positif.");
  }
  return configVersion;
}

function validateStudentGroupConfigRecordV240_(record) {
  const source = record || {};
  return {
    group_code: normalizeStudentGroupCodeV240_(source.group_code),
    display_name: normalizeStudentConfigDisplayNameV240_(source.display_name, "display_name"),
    institution_required: normalizeStoredBooleanStrictV220_(source.institution_required, "institution_required"),
    active: normalizeStoredBooleanStrictV220_(source.active, "active"),
    sort_order: normalizeStudentConfigSortOrderV240_(source.sort_order),
    config_version: normalizeStudentConfigVersionV240_(source.config_version)
  };
}

function validateLiInstitutionConfigRecordV240_(record) {
  const source = record || {};
  return {
    institution_code: normalizeLiInstitutionCodeV240_(source.institution_code),
    display_name: normalizeStudentConfigDisplayNameV240_(source.display_name, "display_name"),
    active: normalizeStoredBooleanStrictV220_(source.active, "active"),
    sort_order: normalizeStudentConfigSortOrderV240_(source.sort_order),
    config_version: normalizeStudentConfigVersionV240_(source.config_version)
  };
}

function findStudentGroupConfigByCodeV240_(rows, groupCode) {
  const normalizedCode = normalizeStudentGroupCodeV240_(groupCode);
  return (rows || []).find((row) => {
    try {
      return normalizeStudentGroupCodeV240_(row.group_code) === normalizedCode;
    } catch (error) {
      return false;
    }
  }) || null;
}

function findLiInstitutionConfigByCodeV240_(rows, institutionCode) {
  const normalizedCode = normalizeLiInstitutionCodeV240_(institutionCode);
  return (rows || []).find((row) => {
    try {
      return normalizeLiInstitutionCodeV240_(row.institution_code) === normalizedCode;
    } catch (error) {
      return false;
    }
  }) || null;
}

function isStudentConfigRecordActiveV240_(record) {
  return normalizeStoredBooleanStrictV220_((record || {}).active, "active");
}

function isStudentGroupConfigActiveV240_(record) {
  return isStudentConfigRecordActiveV240_(record);
}

function isLiInstitutionConfigActiveV240_(record) {
  return isStudentConfigRecordActiveV240_(record);
}

function sortStudentConfigRowsV240_(rows, codeField) {
  return (rows || []).slice().sort((left, right) => {
    const sortDifference = Number(left.sort_order || 0) - Number(right.sort_order || 0);
    if (sortDifference !== 0) {
      return sortDifference;
    }
    const displayDifference = String(left.display_name || "").localeCompare(String(right.display_name || ""));
    if (displayDifference !== 0) {
      return displayDifference;
    }
    return String(left[codeField] || "").localeCompare(String(right[codeField] || ""));
  });
}

function assertStudentConfigCodeImmutableV240_(currentCode, submittedCode, fieldName) {
  const current = normalizeStudentConfigCodeV240_(currentCode, fieldName);
  const submitted = normalizeStudentConfigCodeV240_(submittedCode, fieldName);
  if (current !== submitted) {
    throw new Error((fieldName || "code") + " tidak boleh diubah selepas dicipta.");
  }
  return current;
}

function getStudentConfigInputV240_(payload, fieldName) {
  const source = payload || {};
  return source[fieldName] && typeof source[fieldName] === "object" ? source[fieldName] : source;
}

function getExistingStudentConfigSheetV240_(sheetName) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(sheetName);
  if (!sheet) {
    throw new Error(sheetName + " belum tersedia. Jalankan setupStudentGroupConfigV240 terlebih dahulu.");
  }
  return sheet;
}

function normalizeAdminStudentGroupRecordV240_(row) {
  const validated = validateStudentGroupConfigRecordV240_(row);
  return Object.assign({}, validated, {
    created_at: row.created_at || "",
    created_by: row.created_by || "",
    updated_at: row.updated_at || "",
    updated_by: row.updated_by || ""
  });
}

function normalizeAdminLiInstitutionRecordV240_(row) {
  const validated = validateLiInstitutionConfigRecordV240_(row);
  return Object.assign({}, validated, {
    created_at: row.created_at || "",
    created_by: row.created_by || "",
    updated_at: row.updated_at || "",
    updated_by: row.updated_by || ""
  });
}

function findStudentConfigRowByCodeV240_(sheet, codeField, code) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return null;
  const headers = values[0].map((header) => String(header).trim());
  const codeIndex = headers.indexOf(codeField);
  if (codeIndex === -1) return null;
  for (let index = 1; index < values.length; index += 1) {
    if (String(values[index][codeIndex] || "").trim().toUpperCase() === code) {
      const record = {};
      headers.forEach((header, columnIndex) => { record[header] = values[index][columnIndex]; });
      return { sheet: sheet, rowNumber: index + 1, record: record };
    }
  }
  return null;
}

function getAdminStudentGroups(payload) {
  validateAdminCredentials_(payload);
  const sheet = getExistingStudentConfigSheetV240_(SHEETS.studentGroups);
  return sortStudentConfigRowsV240_(
    getRowsAsObjects_(sheet).map(normalizeAdminStudentGroupRecordV240_),
    "group_code"
  );
}

function getAdminLiInstitutions(payload) {
  validateAdminCredentials_(payload);
  const sheet = getExistingStudentConfigSheetV240_(SHEETS.liInstitutions);
  return sortStudentConfigRowsV240_(
    getRowsAsObjects_(sheet).map(normalizeAdminLiInstitutionRecordV240_),
    "institution_code"
  );
}

function createStudentGroup(payload) {
  const admin = validateAdminCredentials_(payload);
  const input = getStudentConfigInputV240_(payload, "student_group");
  return withScriptLock_(function () {
    const sheet = getExistingStudentConfigSheetV240_(SHEETS.studentGroups);
    const groupCode = normalizeStudentGroupCodeV240_(input.group_code || payload.group_code);
    if (findStudentConfigRowByCodeV240_(sheet, "group_code", groupCode)) {
      throw new Error("group_code telah wujud.");
    }
    const validated = validateStudentGroupConfigRecordV240_(Object.assign({}, input, {
      group_code: groupCode,
      config_version: 1
    }));
    const timestamp = now_();
    const adminIdentity = getSafeAdminIdentity_(admin);
    const record = Object.assign({}, validated, {
      created_at: timestamp,
      created_by: adminIdentity,
      updated_at: timestamp,
      updated_by: adminIdentity
    });
    appendObjectRow_(sheet, HEADERS.STUDENT_GROUPS, record);
    invalidateStudentGroupConfigCacheV240_();
    appendAuditLog("CREATE_STUDENT_GROUP", "", "Admin", adminIdentity, JSON.stringify({
      active: record.active,
      institution_required: record.institution_required,
      sort_order: record.sort_order,
      config_version: record.config_version
    }), "STUDENT_GROUP", record.group_code);
    return normalizeAdminStudentGroupRecordV240_(record);
  });
}

function updateStudentGroup(payload) {
  const admin = validateAdminCredentials_(payload);
  const groupCode = normalizeStudentGroupCodeV240_(payload && payload.group_code);
  const expectedVersion = validateExpectedConfigVersion_(payload && payload.expected_config_version);
  const input = getStudentConfigInputV240_(payload, "student_group");
  if (Object.prototype.hasOwnProperty.call(input, "group_code")) {
    assertStudentConfigCodeImmutableV240_(groupCode, input.group_code, "group_code");
  }
  if (Object.prototype.hasOwnProperty.call(input, "active")) {
    throw new Error("Status active hanya boleh diubah melalui toggleStudentGroupStatus.");
  }
  return withScriptLock_(function () {
    const sheet = getExistingStudentConfigSheetV240_(SHEETS.studentGroups);
    const found = findStudentConfigRowByCodeV240_(sheet, "group_code", groupCode);
    if (!found) throw new Error("Kumpulan pelajar tidak dijumpai.");
    const current = normalizeAdminStudentGroupRecordV240_(found.record);
    assertConfigVersionMatches_(current.config_version, expectedVersion);
    const merged = Object.assign({}, current);
    ["display_name", "sort_order", "institution_required"].forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(input, field)) merged[field] = input[field];
    });
    const validated = validateStudentGroupConfigRecordV240_(merged);
    const changedFields = ["display_name", "sort_order", "institution_required"].filter((field) => (
      String(current[field]) !== String(validated[field])
    ));
    if (!changedFields.length) throw new Error("Tiada perubahan konfigurasi untuk disimpan.");
    const adminIdentity = getSafeAdminIdentity_(admin);
    const updates = {
      display_name: validated.display_name,
      sort_order: validated.sort_order,
      institution_required: validated.institution_required,
      config_version: current.config_version + 1,
      updated_at: now_(),
      updated_by: adminIdentity
    };
    updateRowByHeaders_(sheet, found.rowNumber, updates);
    invalidateStudentGroupConfigCacheV240_();
    appendAuditLog("UPDATE_STUDENT_GROUP", "", "Admin", adminIdentity, JSON.stringify({
      changed_fields: changedFields,
      previous_config_version: current.config_version,
      config_version: updates.config_version
    }), "STUDENT_GROUP", groupCode);
    return normalizeAdminStudentGroupRecordV240_(Object.assign({}, current, updates));
  });
}

function toggleStudentGroupStatus(payload) {
  const admin = validateAdminCredentials_(payload);
  const groupCode = normalizeStudentGroupCodeV240_(payload && payload.group_code);
  const expectedVersion = validateExpectedConfigVersion_(payload && payload.expected_config_version);
  const active = requireBoolean_(payload && payload.active, "active");
  return withScriptLock_(function () {
    const sheet = getExistingStudentConfigSheetV240_(SHEETS.studentGroups);
    const found = findStudentConfigRowByCodeV240_(sheet, "group_code", groupCode);
    if (!found) throw new Error("Kumpulan pelajar tidak dijumpai.");
    const current = normalizeAdminStudentGroupRecordV240_(found.record);
    assertConfigVersionMatches_(current.config_version, expectedVersion);
    if (current.active === active) throw new Error(active ? "Kumpulan sudah aktif." : "Kumpulan sudah tidak aktif.");
    if (!active) {
      assertStudentGroupCanDeactivateV240_(groupCode, getRowsAsObjects_(getSheet_(SHEETS.students)));
    }
    const adminIdentity = getSafeAdminIdentity_(admin);
    const updates = { active: active, config_version: current.config_version + 1, updated_at: now_(), updated_by: adminIdentity };
    updateRowByHeaders_(sheet, found.rowNumber, updates);
    invalidateStudentGroupConfigCacheV240_();
    appendAuditLog(active ? "ACTIVATE_STUDENT_GROUP" : "DEACTIVATE_STUDENT_GROUP", "", "Admin", adminIdentity, JSON.stringify({
      active: { from: current.active, to: active },
      previous_config_version: current.config_version,
      config_version: updates.config_version
    }), "STUDENT_GROUP", groupCode);
    return normalizeAdminStudentGroupRecordV240_(Object.assign({}, current, updates));
  });
}

function createLiInstitution(payload) {
  const admin = validateAdminCredentials_(payload);
  const input = getStudentConfigInputV240_(payload, "li_institution");
  return withScriptLock_(function () {
    const sheet = getExistingStudentConfigSheetV240_(SHEETS.liInstitutions);
    const institutionCode = normalizeLiInstitutionCodeV240_(input.institution_code || payload.institution_code);
    if (findStudentConfigRowByCodeV240_(sheet, "institution_code", institutionCode)) {
      throw new Error("institution_code telah wujud.");
    }
    const validated = validateLiInstitutionConfigRecordV240_(Object.assign({}, input, {
      institution_code: institutionCode,
      config_version: 1
    }));
    const timestamp = now_();
    const adminIdentity = getSafeAdminIdentity_(admin);
    const record = Object.assign({}, validated, {
      created_at: timestamp,
      created_by: adminIdentity,
      updated_at: timestamp,
      updated_by: adminIdentity
    });
    appendObjectRow_(sheet, HEADERS.LI_INSTITUTIONS, record);
    invalidateStudentGroupConfigCacheV240_();
    appendAuditLog("CREATE_LI_INSTITUTION", "", "Admin", adminIdentity, JSON.stringify({
      active: record.active,
      sort_order: record.sort_order,
      config_version: record.config_version
    }), "LI_INSTITUTION", record.institution_code);
    return normalizeAdminLiInstitutionRecordV240_(record);
  });
}

function updateLiInstitution(payload) {
  const admin = validateAdminCredentials_(payload);
  const institutionCode = normalizeLiInstitutionCodeV240_(payload && payload.institution_code);
  const expectedVersion = validateExpectedConfigVersion_(payload && payload.expected_config_version);
  const input = getStudentConfigInputV240_(payload, "li_institution");
  if (Object.prototype.hasOwnProperty.call(input, "institution_code")) {
    assertStudentConfigCodeImmutableV240_(institutionCode, input.institution_code, "institution_code");
  }
  if (Object.prototype.hasOwnProperty.call(input, "active")) {
    throw new Error("Status active hanya boleh diubah melalui toggleLiInstitutionStatus.");
  }
  return withScriptLock_(function () {
    const sheet = getExistingStudentConfigSheetV240_(SHEETS.liInstitutions);
    const found = findStudentConfigRowByCodeV240_(sheet, "institution_code", institutionCode);
    if (!found) throw new Error("Institusi LI tidak dijumpai.");
    const current = normalizeAdminLiInstitutionRecordV240_(found.record);
    assertConfigVersionMatches_(current.config_version, expectedVersion);
    const merged = Object.assign({}, current);
    ["display_name", "sort_order"].forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(input, field)) merged[field] = input[field];
    });
    const validated = validateLiInstitutionConfigRecordV240_(merged);
    const changedFields = ["display_name", "sort_order"].filter((field) => String(current[field]) !== String(validated[field]));
    if (!changedFields.length) throw new Error("Tiada perubahan konfigurasi untuk disimpan.");
    const adminIdentity = getSafeAdminIdentity_(admin);
    const updates = {
      display_name: validated.display_name,
      sort_order: validated.sort_order,
      config_version: current.config_version + 1,
      updated_at: now_(),
      updated_by: adminIdentity
    };
    updateRowByHeaders_(sheet, found.rowNumber, updates);
    invalidateStudentGroupConfigCacheV240_();
    appendAuditLog("UPDATE_LI_INSTITUTION", "", "Admin", adminIdentity, JSON.stringify({
      changed_fields: changedFields,
      previous_config_version: current.config_version,
      config_version: updates.config_version
    }), "LI_INSTITUTION", institutionCode);
    return normalizeAdminLiInstitutionRecordV240_(Object.assign({}, current, updates));
  });
}

function toggleLiInstitutionStatus(payload) {
  const admin = validateAdminCredentials_(payload);
  const institutionCode = normalizeLiInstitutionCodeV240_(payload && payload.institution_code);
  const expectedVersion = validateExpectedConfigVersion_(payload && payload.expected_config_version);
  const active = requireBoolean_(payload && payload.active, "active");
  return withScriptLock_(function () {
    const sheet = getExistingStudentConfigSheetV240_(SHEETS.liInstitutions);
    const found = findStudentConfigRowByCodeV240_(sheet, "institution_code", institutionCode);
    if (!found) throw new Error("Institusi LI tidak dijumpai.");
    const current = normalizeAdminLiInstitutionRecordV240_(found.record);
    assertConfigVersionMatches_(current.config_version, expectedVersion);
    if (current.active === active) throw new Error(active ? "Institusi sudah aktif." : "Institusi sudah tidak aktif.");
    if (!active) {
      const assignmentConfig = getStudentAssignmentConfigV240_();
      if (!assignmentConfig) throw new Error("Konfigurasi penugasan pelajar belum sedia untuk semakan rujukan.");
      assertLiInstitutionCanDeactivateV240_(institutionCode, getRowsAsObjects_(getSheet_(SHEETS.students)), assignmentConfig.groups);
    }
    const adminIdentity = getSafeAdminIdentity_(admin);
    const updates = { active: active, config_version: current.config_version + 1, updated_at: now_(), updated_by: adminIdentity };
    updateRowByHeaders_(sheet, found.rowNumber, updates);
    invalidateStudentGroupConfigCacheV240_();
    appendAuditLog(active ? "ACTIVATE_LI_INSTITUTION" : "DEACTIVATE_LI_INSTITUTION", "", "Admin", adminIdentity, JSON.stringify({
      active: { from: current.active, to: active },
      previous_config_version: current.config_version,
      config_version: updates.config_version
    }), "LI_INSTITUTION", institutionCode);
    return normalizeAdminLiInstitutionRecordV240_(Object.assign({}, current, updates));
  });
}

function getStudentAssignmentConfigV240_() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const groupSheet = spreadsheet.getSheetByName(SHEETS.studentGroups);
    const institutionSheet = spreadsheet.getSheetByName(SHEETS.liInstitutions);
    const studentsSheet = spreadsheet.getSheetByName(SHEETS.students);
    if (!groupSheet || !institutionSheet || !studentsSheet) return null;
    if (getSheetHeadersV240_(studentsSheet).indexOf("institution_code") === -1) return null;
    const groups = getRowsAsObjects_(groupSheet).map(normalizeAdminStudentGroupRecordV240_);
    const institutions = getRowsAsObjects_(institutionSheet).map(normalizeAdminLiInstitutionRecordV240_);
    if (!groups.length) return null;
    const groupCodes = {};
    groups.forEach((group) => {
      if (groupCodes[group.group_code]) throw new Error("Kod kumpulan pendua.");
      groupCodes[group.group_code] = true;
    });
    const institutionCodes = {};
    institutions.forEach((institution) => {
      if (institutionCodes[institution.institution_code]) throw new Error("Kod institusi pendua.");
      institutionCodes[institution.institution_code] = true;
    });
    return {
      groups: sortStudentConfigRowsV240_(groups, "group_code"),
      institutions: sortStudentConfigRowsV240_(institutions, "institution_code")
    };
  } catch (error) {
    return null;
  }
}

function validateAdminStudentAssignmentV240_(input, options, assignmentConfig, currentStudent) {
  const source = input || {};
  const groups = assignmentConfig.groups || [];
  const institutions = assignmentConfig.institutions || [];
  const validated = validateStudentInput_(source, Object.assign({}, options || {}, {
    allowedGroupCodes: groups.map((group) => group.group_code)
  }));
  const group = findStudentGroupConfigByCodeV240_(groups, validated.kelas);
  if (!group) throw new Error("Kumpulan pelajar tidak dijumpai.");
  const current = currentStudent || null;
  const groupChanged = !current || current.kelas !== validated.kelas;
  if (!group.active && groupChanged) throw new Error("Kumpulan tidak aktif dan tidak boleh ditugaskan kepada pelajar.");

  const rawInstitutionCode = String(source.institution_code || "").trim().toUpperCase();
  if (!group.institution_required) {
    if (current && current.kelas === validated.kelas && current.institution_code && !rawInstitutionCode) {
      throw new Error("Rekod mempunyai institution_code yang tidak sepadan. Betulkan penugasan secara eksplisit sebelum menyimpan perubahan lain.");
    }
    if (rawInstitutionCode) throw new Error("institution_code mesti kosong untuk kumpulan ini.");
    validated.institution_code = "";
    return validated;
  }
  if (!rawInstitutionCode) throw new Error("Institusi diperlukan untuk kumpulan ini.");
  const institutionCode = normalizeLiInstitutionCodeV240_(rawInstitutionCode);
  const institution = findLiInstitutionConfigByCodeV240_(institutions, institutionCode);
  if (!institution) throw new Error("Institusi LI tidak dijumpai.");
  const institutionChanged = !current || current.institution_code !== institutionCode || groupChanged;
  if (!institution.active && institutionChanged) throw new Error("Institusi LI tidak aktif dan tidak boleh ditugaskan kepada pelajar.");
  validated.institution_code = institutionCode;
  return validated;
}

function sortAdminStudentsByConfigV240_(rows, groups) {
  const order = {};
  (groups || []).forEach((group, index) => { order[group.group_code] = index + 1; });
  return rows.slice().sort((left, right) => {
    const classDifference = (order[left.kelas] || 999) - (order[right.kelas] || 999);
    if (classDifference !== 0) return classDifference;
    return String(left.nama || left.student_id || "").localeCompare(String(right.nama || right.student_id || ""));
  });
}

function getStudentGroupConfigReadiness(payload) {
  validateAdminCredentials_(payload);
  return assessStudentGroupConfigReadinessV240_();
}

function assessStudentGroupConfigReadinessV240_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const groupSheet = spreadsheet.getSheetByName(SHEETS.studentGroups);
  const institutionSheet = spreadsheet.getSheetByName(SHEETS.liInstitutions);
  const studentsSheet = spreadsheet.getSheetByName(SHEETS.students);
  const enabled = isStudentGroupConfigEnabledV240_();
  const issues = [];
  const migrationIssues = [];
  const counts = {
    student_groups: 0,
    li_institutions: 0,
    students: 0,
    invalid_group_records: 0,
    invalid_institution_records: 0,
    duplicate_group_codes: 0,
    duplicate_institution_codes: 0,
    students_with_invalid_group: 0,
    active_students_with_inactive_or_missing_group: 0,
    li_students_missing_or_invalid_institution: 0,
    non_li_students_with_institution: 0,
    active_li_students_with_inactive_or_missing_institution: 0
  };

  if (!groupSheet) addStudentConfigDiagnosticV240_(issues, "MISSING_STUDENT_GROUPS_SHEET", 1);
  if (!institutionSheet) addStudentConfigDiagnosticV240_(issues, "MISSING_LI_INSTITUTIONS_SHEET", 1);
  if (!studentsSheet) addStudentConfigDiagnosticV240_(issues, "MISSING_STUDENTS_SHEET", 1);
  if (studentsSheet && getSheetHeadersV240_(studentsSheet).indexOf("institution_code") === -1) {
    addStudentConfigDiagnosticV240_(issues, "MISSING_STUDENTS_INSTITUTION_CODE_HEADER", 1);
  }

  const groupRows = groupSheet ? getRowsAsObjects_(groupSheet) : [];
  const institutionRows = institutionSheet ? getRowsAsObjects_(institutionSheet) : [];
  const studentRows = studentsSheet ? getRowsAsObjects_(studentsSheet) : [];
  counts.student_groups = groupRows.length;
  counts.li_institutions = institutionRows.length;
  counts.students = studentRows.length;

  const groupMap = {};
  const groupCodeCounts = {};
  groupRows.forEach((row) => {
    try {
      const code = normalizeStudentGroupCodeV240_(row.group_code);
      groupCodeCounts[code] = (groupCodeCounts[code] || 0) + 1;
    } catch (error) {
      // The full-record validator below reports invalid codes with the record count.
    }
    try {
      const validated = validateStudentGroupConfigRecordV240_(row);
      if (!groupMap[validated.group_code]) groupMap[validated.group_code] = validated;
    } catch (error) {
      counts.invalid_group_records += 1;
    }
  });
  Object.keys(groupCodeCounts).forEach((code) => {
    if (groupCodeCounts[code] > 1) counts.duplicate_group_codes += groupCodeCounts[code] - 1;
  });
  if (counts.invalid_group_records) addStudentConfigDiagnosticV240_(issues, "INVALID_STUDENT_GROUP_RECORDS", counts.invalid_group_records);
  if (counts.duplicate_group_codes) addStudentConfigDiagnosticV240_(issues, "DUPLICATE_STUDENT_GROUP_CODES", counts.duplicate_group_codes);

  const institutionMap = {};
  const institutionCodeCounts = {};
  institutionRows.forEach((row) => {
    try {
      const code = normalizeLiInstitutionCodeV240_(row.institution_code);
      institutionCodeCounts[code] = (institutionCodeCounts[code] || 0) + 1;
    } catch (error) {
      // The full-record validator below reports invalid codes with the record count.
    }
    try {
      const validated = validateLiInstitutionConfigRecordV240_(row);
      if (!institutionMap[validated.institution_code]) institutionMap[validated.institution_code] = validated;
    } catch (error) {
      counts.invalid_institution_records += 1;
    }
  });
  Object.keys(institutionCodeCounts).forEach((code) => {
    if (institutionCodeCounts[code] > 1) counts.duplicate_institution_codes += institutionCodeCounts[code] - 1;
  });
  if (counts.invalid_institution_records) addStudentConfigDiagnosticV240_(issues, "INVALID_LI_INSTITUTION_RECORDS", counts.invalid_institution_records);
  if (counts.duplicate_institution_codes) addStudentConfigDiagnosticV240_(issues, "DUPLICATE_LI_INSTITUTION_CODES", counts.duplicate_institution_codes);

  ["A2", "A3", "LI"].forEach((code) => {
    if (!groupMap[code]) addStudentConfigDiagnosticV240_(issues, "MISSING_REQUIRED_GROUP_" + code, 1);
  });
  ["UMK", "UPM"].forEach((code) => {
    if (!institutionMap[code]) addStudentConfigDiagnosticV240_(issues, "MISSING_REQUIRED_INSTITUTION_" + code, 1);
  });

  studentRows.forEach((student) => {
    const groupCode = String(student.kelas || "").trim().toUpperCase();
    const institutionCode = String(student.institution_code || "").trim().toUpperCase();
    const group = groupMap[groupCode];
    const institution = institutionCode ? institutionMap[institutionCode] : null;
    const activeStudent = isActive_(student.status);

    if (!group) counts.students_with_invalid_group += 1;
    if (activeStudent && (!group || group.active !== true)) {
      counts.active_students_with_inactive_or_missing_group += 1;
    }
    if (group && group.institution_required === true) {
      if (!institution) counts.li_students_missing_or_invalid_institution += 1;
      if (activeStudent && (!institution || institution.active !== true)) {
        counts.active_li_students_with_inactive_or_missing_institution += 1;
      }
    } else if (institutionCode) {
      counts.non_li_students_with_institution += 1;
    }
  });

  if (counts.students_with_invalid_group) {
    addStudentConfigDiagnosticV240_(issues, "STUDENTS_WITH_INVALID_GROUP", counts.students_with_invalid_group);
  }
  if (counts.active_students_with_inactive_or_missing_group) {
    addStudentConfigDiagnosticV240_(migrationIssues, "ACTIVE_STUDENTS_WITH_INACTIVE_OR_MISSING_GROUP", counts.active_students_with_inactive_or_missing_group);
  }
  if (counts.li_students_missing_or_invalid_institution) {
    addStudentConfigDiagnosticV240_(migrationIssues, "LI_STUDENTS_MISSING_OR_INVALID_INSTITUTION", counts.li_students_missing_or_invalid_institution);
  }
  if (counts.non_li_students_with_institution) {
    addStudentConfigDiagnosticV240_(migrationIssues, "NON_LI_STUDENTS_WITH_INSTITUTION", counts.non_li_students_with_institution);
  }
  if (counts.active_li_students_with_inactive_or_missing_institution) {
    addStudentConfigDiagnosticV240_(migrationIssues, "ACTIVE_LI_STUDENTS_WITH_INACTIVE_OR_MISSING_INSTITUTION", counts.active_li_students_with_inactive_or_missing_institution);
  }

  const setupIssueCodes = {
    MISSING_STUDENT_GROUPS_SHEET: true,
    MISSING_LI_INSTITUTIONS_SHEET: true,
    MISSING_STUDENTS_SHEET: true,
    MISSING_STUDENTS_INSTITUTION_CODE_HEADER: true,
    MISSING_REQUIRED_GROUP_A2: true,
    MISSING_REQUIRED_GROUP_A3: true,
    MISSING_REQUIRED_GROUP_LI: true,
    MISSING_REQUIRED_INSTITUTION_UMK: true,
    MISSING_REQUIRED_INSTITUTION_UPM: true
  };
  const hasSetupIssue = issues.some((issue) => setupIssueCodes[issue.code] === true);
  const hasFoundationBlocker = issues.some((issue) => setupIssueCodes[issue.code] !== true);
  let migrationPreview = null;
  let migrationVerification = null;
  if (issues.length === 0 && !enabled) {
    migrationPreview = migrateStudentInstitutionCodesCoreV240_(true);
    migrationVerification = verifyStudentInstitutionMigrationV240_();
  }
  const verificationCounts = migrationVerification && migrationVerification.counts || {};
  const hasMigrationBlocker = Boolean(
    (migrationPreview && migrationPreview.unmatched > 0) ||
    Number(verificationCounts.li_invalid_institution || 0) > 0 ||
    Number(verificationCounts.non_li_with_institution || 0) > 0 ||
    counts.active_students_with_inactive_or_missing_group > 0
  );
  const migrationNeeded = migrationIssues.length > 0 || Boolean(migrationPreview && migrationPreview.matched_blank > 0);
  let operationalState = "READY_FOR_DYNAMIC_LOGIN";
  if (hasSetupIssue) operationalState = "SETUP_REQUIRED";
  else if (hasFoundationBlocker || hasMigrationBlocker) operationalState = "MIGRATION_BLOCKED";
  else if (migrationNeeded) operationalState = "MIGRATION_REQUIRED";
  const readyForDynamicLogin = operationalState === "READY_FOR_DYNAMIC_LOGIN";

  return {
    ready: issues.length === 0 && (!enabled || migrationIssues.length === 0),
    foundation_ready: issues.length === 0,
    ready_for_admin_config: issues.length === 0,
    ready_for_dynamic_login: readyForDynamicLogin,
    migration_ready: !migrationNeeded && !hasMigrationBlocker,
    migration_needed: migrationNeeded,
    migration_blocked: hasFoundationBlocker || hasMigrationBlocker,
    enabled: enabled,
    mode: enabled ? "CONFIG_ENABLED" : "LEGACY_SAFE",
    admin_config_state: issues.length === 0 ? "READY_FOR_ADMIN_CONFIG" : operationalState,
    operational_state: operationalState,
    counts: counts,
    issues: issues,
    migration_issues: migrationIssues,
    migration_preview: migrationPreview ? {
      proposed: migrationPreview.rows_proposed,
      existing: migrationPreview.rows_existing,
      unmatched: migrationPreview.unmatched,
      conflicts: migrationPreview.conflicts
    } : null,
    migration_verification: migrationVerification
  };
}

// This is the only rollout gate future flag-enabling code should call. Phase C
// intentionally provides no flag setter; rollback remains the existing false flag.
function canEnableStudentGroupConfigV240_() {
  return assessStudentGroupConfigReadinessV240_().ready_for_dynamic_login === true;
}

function setStudentGroupConfigEnabled(payload) {
  const admin = validateAdminCredentials_(payload);
  if (!payload || typeof payload.enabled !== "boolean") {
    throw new Error("enabled mesti boolean.");
  }
  const enable = payload.enabled === true;
  if (enable && payload.confirm_enable !== true) {
    throw new Error("Pengaktifan memerlukan confirm_enable=true.");
  }

  return withScriptLock_(function () {
    const previous = isStudentGroupConfigEnabledV240_();
    if (enable && !canEnableStudentGroupConfigV240_()) {
      throw new Error("Dynamic Student Login belum boleh diaktifkan kerana readiness belum lengkap.");
    }
    if (previous !== enable) {
      PropertiesService.getScriptProperties().setProperty(STUDENT_GROUP_CONFIG_PROPERTY, enable ? "true" : "false");
      invalidateStudentGroupConfigCacheV240_();
    }
    const adminIdentity = getSafeAdminIdentity_(admin);
    const auditLogged = previous === enable ? false : Boolean(appendAuditLog(
      enable ? "ENABLE_STUDENT_GROUP_CONFIG_V240" : "DISABLE_STUDENT_GROUP_CONFIG_V240",
      "",
      "Admin",
      adminIdentity,
      JSON.stringify({ enabled: { from: previous, to: enable } }),
      "STUDENT_CONFIG",
      "V2.4"
    ));
    const readiness = assessStudentGroupConfigReadinessV240_();
    return {
      enabled: enable,
      changed: previous !== enable,
      mode: enable ? "dynamic" : "legacy",
      operational_state: readiness.operational_state,
      audit_logged: auditLogged
    };
  }, "Tetapan Dynamic Student Login sedang dikemas kini. Sila cuba sebentar lagi.");
}

function getSheetHeadersV240_(sheet) {
  if (!sheet || sheet.getLastRow() === 0) return [];
  return sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0]
    .map((header) => String(header).trim());
}

function addStudentConfigDiagnosticV240_(target, code, count) {
  target.push({ code: code, count: Number(count) || 0 });
}

function migrateStudentInstitutionCodesV240(options) {
  const settings = options || {};
  const dryRun = settings.dryRun !== false;
  if (dryRun) {
    return migrateStudentInstitutionCodesCoreV240_(true);
  }
  return withScriptLock_(function () {
    return migrateStudentInstitutionCodesCoreV240_(false);
  }, "Migrasi institusi pelajar sedang dijalankan. Sila cuba sebentar lagi.");
}

function migrateStudentInstitutionCodesCoreV240_(dryRun, auditContext) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEETS.students);
  if (!sheet) throw new Error("STUDENTS tidak dijumpai. Jalankan setupStudentGroupConfigV240 dahulu.");

  const values = sheet.getDataRange().getValues();
  const headers = values.length ? values[0].map((header) => String(header).trim()) : [];
  const studentIdIndex = headers.indexOf("student_id");
  const classIndex = headers.indexOf("kelas");
  const institutionIndex = headers.indexOf("institution_code");
  if (studentIdIndex === -1 || classIndex === -1 || institutionIndex === -1) {
    throw new Error("Header STUDENTS untuk migrasi belum lengkap. Jalankan setupStudentGroupConfigV240 dahulu.");
  }

  const result = {
    dry_run: dryRun,
    total_rows: 0,
    total_li: 0,
    matched_blank: 0,
    already_populated: 0,
    applied: 0,
    unmatched: 0,
    conflicts: 0,
    skipped_non_li: 0,
    proposed_by_institution: { UMK: 0, UPM: 0 },
    unmatched_row_numbers: [],
    conflict_row_numbers: [],
    rows_proposed: 0,
    rows_written: 0,
    rows_existing: 0,
    lock_acquired: dryRun ? false : true,
    audit_logged: false
  };
  const writes = [];

  for (let index = 1; index < values.length; index += 1) {
    const row = values[index];
    if (!row.some((cell) => cell !== "")) continue;
    result.total_rows += 1;
    const groupCode = String(row[classIndex] || "").trim().toUpperCase();
    if (groupCode !== "LI") {
      result.skipped_non_li += 1;
      continue;
    }

    result.total_li += 1;
    const studentId = String(row[studentIdIndex] || "").trim().toUpperCase();
    const existingCode = String(row[institutionIndex] || "").trim().toUpperCase();
    const proposedCode = studentId.indexOf("LIUMK-") === 0
      ? "UMK"
      : (studentId.indexOf("LIUPM-") === 0 ? "UPM" : "");
    if (!proposedCode) {
      if (existingCode) {
        result.already_populated += 1;
      } else {
        result.unmatched += 1;
        result.unmatched_row_numbers.push(index + 1);
      }
      continue;
    }

    result.proposed_by_institution[proposedCode] += 1;
    if (existingCode) {
      if (existingCode === proposedCode) {
        result.already_populated += 1;
      } else {
        result.conflicts += 1;
        result.conflict_row_numbers.push(index + 1);
      }
      continue;
    }

    result.matched_blank += 1;
    result.rows_proposed += 1;
    writes.push({ rowNumber: index + 1, institutionCode: proposedCode });
  }

  result.rows_existing = result.already_populated;

  if (!dryRun) {
    writes.forEach((write) => {
      sheet.getRange(write.rowNumber, institutionIndex + 1).setValue(write.institutionCode);
      result.applied += 1;
      result.rows_written += 1;
    });
    if (result.applied > 0) {
      invalidateStudentLoginDirectoryCacheV240_();
      const actor = auditContext && auditContext.actor ? auditContext.actor : "SYSTEM_MIGRATION_V2.4";
      const role = auditContext && auditContext.role ? auditContext.role : "SYSTEM";
      result.audit_logged = Boolean(appendAuditLog(
        "MIGRATE_STUDENT_INSTITUTION_CODES_V240",
        "",
        role,
        actor,
        JSON.stringify({
          total_rows: result.total_rows,
          total_li: result.total_li,
          matched_blank: result.matched_blank,
          already_populated: result.already_populated,
          applied: result.applied,
          unmatched: result.unmatched,
          conflicts: result.conflicts,
          skipped_non_li: result.skipped_non_li
        }),
        "STUDENT_CONFIG",
        "V2.4"
      ));
    }
  }

  return result;
}

function verifyStudentInstitutionMigrationV240_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const studentsSheet = spreadsheet.getSheetByName(SHEETS.students);
  const institutionsSheet = spreadsheet.getSheetByName(SHEETS.liInstitutions);
  if (!studentsSheet || !institutionsSheet) {
    return {
      verified: false,
      counts: {
        total_rows: 0,
        total_li: 0,
        li_missing_institution: 0,
        li_invalid_institution: 0,
        non_li_with_institution: 0,
        legacy_mapping_conflicts: 0
      },
      issues: [{ code: "SETUP_REQUIRED", count: 1 }]
    };
  }

  const validInstitutions = {};
  getRowsAsObjects_(institutionsSheet).forEach((row) => {
    try {
      const institution = validateLiInstitutionConfigRecordV240_(row);
      validInstitutions[institution.institution_code] = true;
    } catch (error) {
      // Foundation readiness reports malformed institution rows separately.
    }
  });
  const counts = {
    total_rows: 0,
    total_li: 0,
    li_missing_institution: 0,
    li_invalid_institution: 0,
    non_li_with_institution: 0,
    legacy_mapping_conflicts: 0
  };
  getRowsAsObjects_(studentsSheet).forEach((student) => {
    counts.total_rows += 1;
    const groupCode = String(student.kelas || "").trim().toUpperCase();
    const institutionCode = String(student.institution_code || "").trim().toUpperCase();
    if (groupCode !== "LI") {
      if (institutionCode) counts.non_li_with_institution += 1;
      return;
    }
    counts.total_li += 1;
    if (!institutionCode) counts.li_missing_institution += 1;
    else if (!validInstitutions[institutionCode]) counts.li_invalid_institution += 1;

    const studentId = String(student.student_id || "").trim().toUpperCase();
    const legacyCode = studentId.indexOf("LIUMK-") === 0
      ? "UMK"
      : (studentId.indexOf("LIUPM-") === 0 ? "UPM" : "");
    if (legacyCode && institutionCode && institutionCode !== legacyCode) {
      counts.legacy_mapping_conflicts += 1;
    }
  });
  const issues = [];
  Object.keys(counts).forEach((key) => {
    if (key !== "total_rows" && key !== "total_li" && counts[key] > 0) {
      issues.push({ code: key.toUpperCase(), count: counts[key] });
    }
  });
  return {
    verified: issues.length === 0,
    counts: counts,
    issues: issues
  };
}

function runStudentInstitutionMigration(payload) {
  const admin = validateAdminCredentials_(payload);
  const mode = String(payload && payload.mode || "dry-run").trim().toLowerCase();
  if (mode !== "dry-run" && mode !== "apply") {
    throw new Error("Mode migrasi mesti dry-run atau apply.");
  }
  if (mode === "dry-run") {
    const readiness = assessStudentGroupConfigReadinessV240_();
    if (!readiness.foundation_ready) {
      throw new Error("Setup konfigurasi pelajar belum lengkap. Semak status kesiapsiagaan dahulu.");
    }
    const result = migrateStudentInstitutionCodesCoreV240_(true);
    result.verification = verifyStudentInstitutionMigrationV240_();
    const verificationCounts = result.verification.counts || {};
    result.can_apply = result.unmatched === 0 && result.conflicts === 0 &&
      Number(verificationCounts.li_invalid_institution || 0) === 0 &&
      Number(verificationCounts.non_li_with_institution || 0) === 0 &&
      Number(verificationCounts.legacy_mapping_conflicts || 0) === 0;
    return result;
  }
  if (!payload || payload.dryRun !== false || payload.confirm_apply !== true) {
    throw new Error("Apply memerlukan dryRun=false dan pengesahan confirm_apply=true.");
  }
  return withScriptLock_(function () {
    const readiness = assessStudentGroupConfigReadinessV240_();
    if (!readiness.foundation_ready) {
      throw new Error("Setup konfigurasi pelajar belum lengkap. Apply dibatalkan.");
    }
    const preview = migrateStudentInstitutionCodesCoreV240_(true);
    const verification = verifyStudentInstitutionMigrationV240_();
    const verificationCounts = verification.counts || {};
    if (preview.unmatched > 0 || preview.conflicts > 0 ||
        Number(verificationCounts.li_invalid_institution || 0) > 0 ||
        Number(verificationCounts.non_li_with_institution || 0) > 0 ||
        Number(verificationCounts.legacy_mapping_conflicts || 0) > 0) {
      throw new Error("Apply dibatalkan kerana terdapat rekod tidak sepadan atau konflik.");
    }
    const result = migrateStudentInstitutionCodesCoreV240_(false, {
      role: "Admin",
      actor: getSafeAdminIdentity_(admin)
    });
    result.can_apply = false;
    result.verification = verifyStudentInstitutionMigrationV240_();
    return result;
  }, "Migrasi institusi pelajar sedang dijalankan. Sila cuba sebentar lagi.");
}

function countActiveStudentsReferencingGroupV240_(groupCode, studentRows) {
  const normalizedCode = normalizeStudentGroupCodeV240_(groupCode);
  return (studentRows || []).filter((student) => (
    isActive_(student.status) && String(student.kelas || "").trim().toUpperCase() === normalizedCode
  )).length;
}

function countActiveLiStudentsReferencingInstitutionV240_(institutionCode, studentRows, groupRows) {
  const normalizedCode = normalizeLiInstitutionCodeV240_(institutionCode);
  const institutionRequiredGroups = {};
  if (Array.isArray(groupRows) && groupRows.length) {
    groupRows.forEach((row) => {
      try {
        const group = validateStudentGroupConfigRecordV240_(row);
        if (group.institution_required) institutionRequiredGroups[group.group_code] = true;
      } catch (error) {
        // Invalid configuration is handled by readiness; it cannot authorize deactivation.
      }
    });
  } else {
    institutionRequiredGroups.LI = true;
  }
  return (studentRows || []).filter((student) => (
    isActive_(student.status) &&
    institutionRequiredGroups[String(student.kelas || "").trim().toUpperCase()] === true &&
    String(student.institution_code || "").trim().toUpperCase() === normalizedCode
  )).length;
}

function assertStudentGroupCanDeactivateV240_(groupCode, studentRows) {
  const referenceCount = countActiveStudentsReferencingGroupV240_(groupCode, studentRows);
  if (referenceCount > 0) {
    throw new Error("Kumpulan tidak boleh dinyahaktif kerana masih dirujuk oleh " + referenceCount + " pelajar aktif.");
  }
  return true;
}

function assertLiInstitutionCanDeactivateV240_(institutionCode, studentRows, groupRows) {
  const referenceCount = countActiveLiStudentsReferencingInstitutionV240_(institutionCode, studentRows, groupRows);
  if (referenceCount > 0) {
    throw new Error("Institusi LI tidak boleh dinyahaktif kerana masih dirujuk oleh " + referenceCount + " pelajar aktif dalam kumpulan yang memerlukan institusi.");
  }
  return true;
}

function findActiveStudent_(studentId, noMatrik) {
  const throttleKeys = [normalizeText_(studentId)];
  assertLoginNotLocked_("student", throttleKeys);
  const match = getRowsAsObjects_(getSheet_(SHEETS.students)).find((student) => (
    normalizeText_(student.student_id) === normalizeText_(studentId) &&
    normalizeText_(student.no_matrik) === normalizeText_(noMatrik) &&
    isActive_(student.status)
  ));
  if (studentId && noMatrik) recordLoginResult_("student", throttleKeys, Boolean(match));
  return match;
}

function findStudentByIdAndMatric_(studentId, noMatrik) {
  return getRowsAsObjects_(getSheet_(SHEETS.students)).find((student) => (
    normalizeText_(student.student_id) === normalizeText_(studentId) &&
    normalizeText_(student.no_matrik) === normalizeText_(noMatrik)
  ));
}

// Had cubaan login: 10 kali gagal bagi satu akaun = sekat 15 minit.
// CacheService tiada dianggap tiada had, supaya login tidak rosak.
const LOGIN_MAX_FAILURES = 10;
const LOGIN_LOCK_SECONDS = 15 * 60;

function loginFailureCacheKey_(role, identity) {
  return ("eouting:login-fail:" + role + ":" + identity).slice(0, 240);
}

function assertLoginNotLocked_(role, identities) {
  let locked = false;
  try {
    const cache = CacheService.getScriptCache();
    locked = identities.filter(Boolean).some((identity) =>
      Number(cache.get(loginFailureCacheKey_(role, identity)) || 0) >= LOGIN_MAX_FAILURES);
  } catch (error) {
    return;
  }
  if (locked) throw new Error("Terlalu banyak cubaan gagal. Sila cuba lagi selepas 15 minit.");
}

function recordLoginResult_(role, identities, success) {
  try {
    const cache = CacheService.getScriptCache();
    identities.filter(Boolean).forEach((identity) => {
      const key = loginFailureCacheKey_(role, identity);
      if (success) {
        cache.remove(key);
      } else {
        cache.put(key, String(Number(cache.get(key) || 0) + 1), LOGIN_LOCK_SECONDS);
      }
    });
  } catch (error) {
    // Had cubaan ialah lapisan tambahan sahaja.
  }
}

function findActiveWarden_(wardenName, pin) {
  const normalizedName = normalizeText_(wardenName);
  const normalizedPin = String(pin === undefined || pin === null ? "" : pin).trim();

  if (!normalizedName || !normalizedPin) {
    return null;
  }

  assertLoginNotLocked_("warden", [normalizedName]);
  const match = getRowsAsObjects_(getSheet_(SHEETS.wardens)).find((warden) => (
    normalizeText_(warden.nama_warden) === normalizedName &&
    isActive_(warden.status) &&
    String(warden.pin === undefined || warden.pin === null ? "" : warden.pin).trim() === normalizedPin
  ));
  recordLoginResult_("warden", [normalizedName], Boolean(match));
  return match;
}

function findActiveGuard_(guardName, pin) {
  const normalizedName = normalizeText_(guardName);
  const normalizedPin = String(pin === undefined || pin === null ? "" : pin).trim();

  if (!normalizedName || !normalizedPin) {
    return null;
  }

  assertLoginNotLocked_("guard", [normalizedName]);
  const match = getRowsAsObjects_(getSheet_(SHEETS.guards)).find((guard) => (
    normalizeText_(guard.nama_guard) === normalizedName &&
    isActive_(guard.status) &&
    String(guard.pin === undefined || guard.pin === null ? "" : guard.pin).trim() === normalizedPin
  ));
  recordLoginResult_("guard", [normalizedName], Boolean(match));
  return match;
}

function isActive_(status) {
  return normalizeText_(status) === "aktif";
}

function pick_(object, keys) {
  const result = {};
  keys.forEach((key) => {
    result[key] = object[key] || "";
  });
  return result;
}

function createRequestId_(date) {
  const datePart = Utilities.formatDate(date, "Asia/Kuala_Lumpur", "yyyyMMdd-HHmmss");
  const randomPart = Math.floor(Math.random() * 9000) + 1000;
  return "OUT-" + datePart + "-" + randomPart;
}

// Photo adapter v1 signs UTF-8 fields joined by LF, without a trailing LF:
// version, key_id, epoch-seconds timestamp, UUID nonce, action,
// lowercase SHA-256 hex of fixed-order JSON {photo_variant,entries:[
// {student_id,photo_file_id,photo_updated_at}]}. Never log this envelope.
function canonicalTrustedPhotoPayload_(payload) {
  return JSON.stringify({ photo_variant: payload.photo_variant, entries: payload.entries.map(function (entry) {
    return { student_id: entry.student_id, photo_file_id: entry.photo_file_id,
      photo_updated_at: entry.photo_updated_at };
  }) });
}

function canonicalPhotoUploadPayload_(payload) {
  return JSON.stringify({
    operation_id: String(payload.operation_id || ""),
    student_id: String(payload.student_id || ""),
    mime_type: String(payload.mime_type || ""),
    image_base64: String(payload.image_base64 || ""),
    expected_old_file_id: String(payload.expected_old_file_id || ""),
    expected_old_photo_updated_at: String(payload.expected_old_photo_updated_at || "")
  });
}
function canonicalPhotoRemovePayload_(payload) {
  return JSON.stringify({
    operation_id: String(payload.operation_id || ""),
    student_id: String(payload.student_id || ""),
    expected_old_file_id: String(payload.expected_old_file_id || ""),
    expected_old_photo_updated_at: String(payload.expected_old_photo_updated_at || "")
  });
}

function canonicalPreviousPhotoCleanupPayload_(payload) {
  return JSON.stringify({
    operation_id: String(payload.operation_id || ""),
    student_id: String(payload.student_id || ""),
    expected_old_file_id: String(payload.expected_old_file_id || ""),
    new_file_id: String(payload.new_file_id || "")
  });
}

function photoAdapterHex_(bytes) {
  return bytes.map(function (byte) { return (byte & 255).toString(16).padStart(2, "0"); }).join("");
}

function photoAdapterFault_(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}

function photoAdapterHasKeys_(value, keys) {
  return Object.keys(value).sort().join("|") === keys.slice().sort().join("|");
}

function verifyTrustedPhotoRequest_(request) {
  const invalid = function () { throw photoAdapterFault_("TRUSTED_REQUEST_INVALID"); };
  if (!request || typeof request !== "object" || Array.isArray(request) ||
      ["getTrustedProfilePhotos", "uploadTrustedProfilePhoto", "removeTrustedProfilePhoto", "probeTrustedPhotoOperation", "cleanupTrustedPreviousProfilePhoto"].indexOf(request.action) === -1 || !request.auth || !request.payload ||
      typeof request.auth !== "object" || Array.isArray(request.auth) ||
      typeof request.payload !== "object" || Array.isArray(request.payload) ||
      !photoAdapterHasKeys_(request, ["action", "payload", "auth"])) invalid();
  const auth = request.auth;
  if (!photoAdapterHasKeys_(auth, ["version", "key_id", "timestamp", "nonce", "signature"])) invalid();

if (request.action === "getTrustedProfilePhotos") {
  if (!photoAdapterHasKeys_(request.payload, ["photo_variant", "entries"])) invalid();
} else if (request.action === "uploadTrustedProfilePhoto") {
  if (!photoAdapterHasKeys_(request.payload, [
    "operation_id",
    "student_id",
    "mime_type",
    "image_base64",
    "expected_old_file_id",
    "expected_old_photo_updated_at"
  ])) invalid();
} else if (request.action === "removeTrustedProfilePhoto") {
  if (!photoAdapterHasKeys_(request.payload, [
    "operation_id",
    "student_id",
    "expected_old_file_id",
    "expected_old_photo_updated_at"
  ])) invalid();
} else if (request.action === "cleanupTrustedPreviousProfilePhoto") {
  if (!photoAdapterHasKeys_(request.payload, [
    "operation_id", "student_id", "expected_old_file_id", "new_file_id"
  ])) invalid();
} else {
  if (!photoAdapterHasKeys_(request.payload, [
    "operation_id", "student_id", "operation_type", "expected_old_file_id"
  ])) invalid();
}
  if (auth.version !== "1" || !/^[A-Za-z0-9_-]{1,32}$/.test(auth.key_id || "") ||
      !Number.isSafeInteger(auth.timestamp) ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(auth.nonce || "") ||
      !/^[0-9a-f]{64}$/.test(auth.signature || "")) invalid();
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - auth.timestamp) > 60) throw photoAdapterFault_("TRUSTED_REQUEST_EXPIRED");
  const payload = request.payload;

if (request.action === "getTrustedProfilePhotos") {
  if (["thumbnail", "full"].indexOf(payload.photo_variant) === -1 ||
      !Array.isArray(payload.entries) || !payload.entries.length || payload.entries.length > 100) invalid();

  const seen = {};

  payload.entries.forEach(function (entry) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry) ||
        typeof entry.student_id !== "string" || !entry.student_id || entry.student_id.length > 128 ||
        typeof entry.photo_file_id !== "string" || !entry.photo_file_id || entry.photo_file_id.length > 256 ||
        typeof entry.photo_updated_at !== "string" || entry.photo_updated_at.length > 128 ||
        seen[entry.student_id] ||
        !photoAdapterHasKeys_(entry, ["student_id", "photo_file_id", "photo_updated_at"])) invalid();

    seen[entry.student_id] = true;
  });
} else if (request.action === "uploadTrustedProfilePhoto") {
  if (typeof payload.operation_id !== "string" || !payload.operation_id.trim() ||
      typeof payload.student_id !== "string" || !payload.student_id.trim() ||
      typeof payload.mime_type !== "string" ||
      ["image/jpeg", "image/png", "image/webp"].indexOf(payload.mime_type.toLowerCase()) === -1 ||
      typeof payload.image_base64 !== "string" || !payload.image_base64 ||
      typeof payload.expected_old_file_id !== "string" ||
      typeof payload.expected_old_photo_updated_at !== "string") invalid();
} else if (request.action === "removeTrustedProfilePhoto") {
  if (typeof payload.operation_id !== "string" || !payload.operation_id.trim() ||
      typeof payload.student_id !== "string" || !payload.student_id.trim() ||
      typeof payload.expected_old_file_id !== "string" || !payload.expected_old_file_id.trim() ||
      typeof payload.expected_old_photo_updated_at !== "string") invalid();
} else if (request.action === "cleanupTrustedPreviousProfilePhoto") {
  if (typeof payload.operation_id !== "string" || !/^phu_[0-9a-f]{40}$/.test(payload.operation_id) ||
      typeof payload.student_id !== "string" || !payload.student_id.trim() ||
      typeof payload.expected_old_file_id !== "string" || !payload.expected_old_file_id.trim() ||
      typeof payload.new_file_id !== "string" || !payload.new_file_id.trim() ||
      payload.expected_old_file_id === payload.new_file_id) invalid();
} else {
  if (typeof payload.operation_id !== "string" || !/^ph[ur]_[0-9a-f]{40}$/.test(payload.operation_id) ||
      typeof payload.student_id !== "string" || !payload.student_id.trim() ||
      ["UPLOAD", "REMOVE"].indexOf(payload.operation_type) === -1 ||
      (payload.operation_type === "UPLOAD" ? payload.operation_id.indexOf("phu_") !== 0 :
        payload.operation_id.indexOf("phr_") !== 0) ||
      typeof payload.expected_old_file_id !== "string" ||
      (payload.operation_type === "REMOVE" && !payload.expected_old_file_id.trim())) invalid();
}
  const secret = PropertiesService.getScriptProperties().getProperty("PHOTO_ADAPTER_KEY_" + auth.key_id);
  if (!secret) throw photoAdapterFault_("TRUSTED_REQUEST_SIGNATURE_INVALID");
  const canonicalPayload = request.action === "getTrustedProfilePhotos"
  ? canonicalTrustedPhotoPayload_(payload)
  : request.action === "uploadTrustedProfilePhoto"
    ? canonicalPhotoUploadPayload_(payload)
    : request.action === "removeTrustedProfilePhoto"
      ? canonicalPhotoRemovePayload_(payload)
      : request.action === "cleanupTrustedPreviousProfilePhoto"
        ? canonicalPreviousPhotoCleanupPayload_(payload)
      : canonicalPhotoOperationProbePayload_(payload);

const payloadHash = photoAdapterHex_(Utilities.computeDigest(
  Utilities.DigestAlgorithm.SHA_256,
  canonicalPayload,
  Utilities.Charset.UTF_8
));
  const signed = [auth.version, auth.key_id, String(auth.timestamp), auth.nonce,
    request.action, payloadHash].join("\n");
  const expected = Utilities.computeHmacSha256Signature(signed, secret, Utilities.Charset.UTF_8);
  const supplied = auth.signature.match(/.{2}/g).map(function (pair) { return parseInt(pair, 16); });
  let difference = 0;
  expected.forEach(function (byte, index) { difference |= (byte & 255) ^ supplied[index]; });
  if (difference !== 0) throw photoAdapterFault_("TRUSTED_REQUEST_SIGNATURE_INVALID");
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) throw photoAdapterFault_("PHOTO_ADAPTER_TEMPORARY_ERROR");
  try {
    const cache = CacheService.getScriptCache();
    const nonceKey = ["photo-adapter", auth.version, auth.key_id, request.action, auth.nonce].join(":");
    if (cache.get(nonceKey)) throw photoAdapterFault_("TRUSTED_REQUEST_REPLAY");
    cache.put(nonceKey, "1", 120);
  } catch (error) {
    if (error && error.code === "TRUSTED_REQUEST_REPLAY") throw error;
    throw photoAdapterFault_("PHOTO_ADAPTER_TEMPORARY_ERROR");
  } finally {
    lock.releaseLock();
  }
  return payload;
}

function getTrustedProfilePhotos_(request) {
  try {
    const payload = verifyTrustedPhotoRequest_(request);
    const folder = getProfilePhotoFolder_();

    const entries = payload.entries.reduce(function (result, entry) {
      const file = getVerifiedProfilePhotoFile_(entry.photo_file_id, folder);
      if (!file) return result;

      const mimeType = String(file.getMimeType() || "").toLowerCase();

      if (["image/jpeg", "image/png", "image/webp"].indexOf(mimeType) === -1) {
        return result;
      }

      result.push({
        studentId: entry.student_id,
        fileId: entry.photo_file_id,
        file: file,
        mimeType: mimeType,
        photoUpdatedAt: entry.photo_updated_at
      });

      return result;
    }, []);

    if (payload.photo_variant === "thumbnail") {
      return jsonResponse({
        photos: fetchProfilePhotoThumbnails_(entries)
      });
    }

    return jsonResponse({
      photos: entries.reduce(function (result, entry) {
        const bytes = entry.file.getBlob().getBytes();

        if (!bytes.length || bytes.length > 800 * 1024) {
          return result;
        }

        result.push({
          student_id: entry.studentId,
          photo_data_uri:
            "data:" +
            entry.mimeType +
            ";base64," +
            Utilities.base64Encode(bytes),
          photo_updated_at: entry.photoUpdatedAt
        });

        return result;
      }, [])
    });
  } catch (error) {
    const safe = [
      "TRUSTED_REQUEST_INVALID",
      "TRUSTED_REQUEST_EXPIRED",
      "TRUSTED_REQUEST_REPLAY",
      "TRUSTED_REQUEST_SIGNATURE_INVALID",
      "PHOTO_ADAPTER_TEMPORARY_ERROR"
    ].indexOf(error && error.code) !== -1;

    return errorResponse(
      safe ? error.code : "PHOTO_ADAPTER_TEMPORARY_ERROR"
    );
  }
}

function uploadTrustedProfilePhoto_(request) {
  try {
    const payload = verifyTrustedPhotoRequest_(request);

    const studentId = String(payload.student_id || "").trim();
    const mimeType = String(payload.mime_type || "").trim().toLowerCase();
    const imageBase64 = String(payload.image_base64 || "").trim();
    const operationId = String(payload.operation_id || "").trim();

    if (
      !studentId ||
      !operationId ||
      ["image/jpeg", "image/png", "image/webp"].indexOf(mimeType) === -1 ||
      !imageBase64 ||
      imageBase64.length > 1100 * 1024 ||
      imageBase64.length % 4 !== 0 ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(imageBase64)
    ) {
      throw photoAdapterFault_("TRUSTED_REQUEST_INVALID");
    }

    let bytes;

    try {
      bytes = Utilities.base64Decode(imageBase64);
    } catch (error) {
      throw photoAdapterFault_("TRUSTED_REQUEST_INVALID");
    }

    if (!bytes || !bytes.length || bytes.length > 800 * 1024) {
      throw photoAdapterFault_("TRUSTED_REQUEST_INVALID");
    }

    const folder = getProfilePhotoFolder_();

    const safeStudentId = studentId.replace(/[^A-Za-z0-9_]/g, "_");
    const safeOperationId = operationId.replace(/[^A-Za-z0-9_-]/g, "_");
    const fileName = "profile_" + safeStudentId + "_" + safeOperationId + ".jpg";

    const lock = LockService.getScriptLock();

    try {
      lock.waitLock(30000);

      const existingFiles = folder.getFilesByName(fileName);

      if (existingFiles.hasNext()) {
        const existingFile = existingFiles.next();

        if (existingFile.isTrashed()) {
          throw photoAdapterFault_("PHOTO_ADAPTER_TEMPORARY_ERROR");
        }

        return jsonResponse({
          operation_id: operationId,
          student_id: studentId,
          has_profile_photo: true,
          photo_file_id: existingFile.getId(),
          photo_updated_at: Utilities.formatDate(
            existingFile.getDateCreated(),
            "Asia/Kuala_Lumpur",
            "yyyy-MM-dd HH:mm:ss"
          )
        });
      }

      const sourceBlob = Utilities.newBlob(bytes, mimeType, fileName);

      const jpegBlob = mimeType === "image/jpeg"
        ? sourceBlob
        : sourceBlob.getAs(MimeType.JPEG).setName(fileName);

      const newFile = folder.createFile(jpegBlob);

      return jsonResponse({
        operation_id: operationId,
        student_id: studentId,
        has_profile_photo: true,
        photo_file_id: newFile.getId(),
        photo_updated_at: Utilities.formatDate(
          newFile.getDateCreated(),
          "Asia/Kuala_Lumpur",
          "yyyy-MM-dd HH:mm:ss"
        )
      });
    } finally {
      try {
        lock.releaseLock();
      } catch (error) {
        // Ignore release error.
      }
    }
  } catch (error) {
    const safe = [
      "TRUSTED_REQUEST_INVALID",
      "TRUSTED_REQUEST_EXPIRED",
      "TRUSTED_REQUEST_REPLAY",
      "TRUSTED_REQUEST_SIGNATURE_INVALID",
      "PHOTO_ADAPTER_TEMPORARY_ERROR"
    ].indexOf(error && error.code) !== -1;

    return errorResponse(
      safe ? error.code : "PHOTO_ADAPTER_TEMPORARY_ERROR"
    );
  }
}
function canonicalPhotoOperationProbePayload_(payload) {
  return JSON.stringify({
    operation_id: String(payload.operation_id || ""),
    student_id: String(payload.student_id || ""),
    operation_type: String(payload.operation_type || ""),
    expected_old_file_id: String(payload.expected_old_file_id || "")
  });
}
function removeTrustedProfilePhoto_(request) {
  try {
    const payload = verifyTrustedPhotoRequest_(request);

    const operationId = String(payload.operation_id || "").trim();
    const studentId = String(payload.student_id || "").trim();
    const fileId = String(payload.expected_old_file_id || "").trim();

    if (!operationId || !studentId || !fileId) {
      throw photoAdapterFault_("TRUSTED_REQUEST_INVALID");
    }

    const folder = getProfilePhotoFolder_();
    const lock = LockService.getScriptLock();

    if (!lock.tryLock(30000)) {
      throw photoAdapterFault_("PHOTO_ADAPTER_TEMPORARY_ERROR");
    }

    try {
      let file;

      try {
        file = DriveApp.getFileById(fileId);
      } catch (error) {
        throw photoAdapterFault_("PHOTO_ADAPTER_TEMPORARY_ERROR");
      }

      if (!isFileInFolder_(file, folder.getId())) {
        throw photoAdapterFault_("TRUSTED_REQUEST_INVALID");
      }

      if (!file.isTrashed()) {
        file.setTrashed(true);
      }

      return jsonResponse({
        operation_id: operationId,
        student_id: studentId,
        has_profile_photo: false,
        photo_updated_at: ""
      });
    } finally {
      try {
        lock.releaseLock();
      } catch (error) {
        // Ignore release error.
      }
    }
  } catch (error) {
    const safe = [
      "TRUSTED_REQUEST_INVALID",
      "TRUSTED_REQUEST_EXPIRED",
      "TRUSTED_REQUEST_REPLAY",
      "TRUSTED_REQUEST_SIGNATURE_INVALID",
      "PHOTO_ADAPTER_TEMPORARY_ERROR"
    ].indexOf(error && error.code) !== -1;

    return errorResponse(
      safe ? error.code : "PHOTO_ADAPTER_TEMPORARY_ERROR"
    );
  }
}

// Post-completion cleanup only: this action never changes the new photo or Sheets.
function cleanupTrustedPreviousProfilePhoto_(request) {
  try {
    const payload = verifyTrustedPhotoRequest_(request);
    const folder = getProfilePhotoFolder_();
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(30000)) throw photoAdapterFault_("PHOTO_ADAPTER_TEMPORARY_ERROR");
    let cleanupStatus;
    try {
      let file;
      try { file = DriveApp.getFileById(payload.expected_old_file_id); }
      catch (error) { throw photoAdapterFault_("PHOTO_ADAPTER_TEMPORARY_ERROR"); }
      if (!isFileInFolder_(file, folder.getId()) ||
          ["image/jpeg", "image/png", "image/webp"].indexOf(String(file.getMimeType() || "").toLowerCase()) === -1) {
        throw photoAdapterFault_("TRUSTED_REQUEST_INVALID");
      }
      cleanupStatus = file.isTrashed() ? "ALREADY_TRASHED" : "TRASHED";
      if (cleanupStatus === "TRASHED") file.setTrashed(true);
    } finally {
      try { lock.releaseLock(); } catch (error) { /* Ignore release error. */ }
    }
    const data = { operation_id: payload.operation_id, student_id: payload.student_id,
      cleanup_status: cleanupStatus };
    const secret = PropertiesService.getScriptProperties().getProperty("PHOTO_ADAPTER_KEY_" + request.auth.key_id);
    const signed = "photo-cleanup-response\n" + request.auth.nonce + "\n" + JSON.stringify(data);
    const signature = photoAdapterHex_(Utilities.computeHmacSha256Signature(
      signed, secret, Utilities.Charset.UTF_8));
    return jsonResponse({ data: data, signature: signature });
  } catch (error) {
    const safe = ["TRUSTED_REQUEST_INVALID", "TRUSTED_REQUEST_EXPIRED", "TRUSTED_REQUEST_REPLAY",
      "TRUSTED_REQUEST_SIGNATURE_INVALID", "PHOTO_ADAPTER_TEMPORARY_ERROR"].indexOf(error && error.code) !== -1;
    return errorResponse(safe ? error.code : "PHOTO_ADAPTER_TEMPORARY_ERROR");
  }
}

// Signed, read-only metadata probe for a journal-bound recovery operation.
// This function never reads image bytes, Sheets, or browser-supplied file IDs.
function probeTrustedPhotoOperation_(request) {
  try {
    const payload = verifyTrustedPhotoRequest_(request);
    const data = {
      operation_id: payload.operation_id,
      student_id: payload.student_id,
      operation_type: payload.operation_type,
      state: "UNKNOWN",
      photo_file_id: "",
      photo_updated_at: ""
    };
    try {
      const folder = getProfilePhotoFolder_();
      if (payload.operation_type === "UPLOAD") {
        const safeStudentId = payload.student_id.replace(/[^A-Za-z0-9_]/g, "_");
        const safeOperationId = payload.operation_id.replace(/[^A-Za-z0-9_-]/g, "_");
        const files = folder.getFilesByName("profile_" + safeStudentId + "_" + safeOperationId + ".jpg");
        let found = null;
        let count = 0;
        while (files.hasNext()) {
          const file = files.next();
          if (!isFileInFolder_(file, folder.getId()) || file.isTrashed() ||
              ["image/jpeg", "image/png", "image/webp"].indexOf(String(file.getMimeType() || "").toLowerCase()) === -1) {
            count = -1;
            break;
          }
          count++;
          if (count > 1) break;
          found = file;
        }
        if (count === 0) data.state = "NOT_FOUND";
        if (count > 1) data.state = "AMBIGUOUS";
        if (count === 1 && found) {
          data.state = "FOUND_UNIQUE";
          data.photo_file_id = found.getId();
          data.photo_updated_at = Utilities.formatDate(found.getDateCreated(),
            "Asia/Kuala_Lumpur", "yyyy-MM-dd HH:mm:ss");
        }
      } else {
        const file = DriveApp.getFileById(payload.expected_old_file_id);
        if (isFileInFolder_(file, folder.getId()) &&
            ["image/jpeg", "image/png", "image/webp"].indexOf(String(file.getMimeType() || "").toLowerCase()) !== -1) {
          data.state = file.isTrashed() ? "TRASHED_CONFIRMED" : "ACTIVE_CONFIRMED";
        }
      }
    } catch (error) {
      data.state = "UNKNOWN";
      data.photo_file_id = "";
      data.photo_updated_at = "";
    }
    const secret = PropertiesService.getScriptProperties().getProperty("PHOTO_ADAPTER_KEY_" + request.auth.key_id);
    const signed = "photo-recovery-response\n" + request.auth.nonce + "\n" + JSON.stringify(data);
    const signature = photoAdapterHex_(Utilities.computeHmacSha256Signature(
      signed, secret, Utilities.Charset.UTF_8));
    return jsonResponse({ data: data, signature: signature });
  } catch (error) {
    const safe = ["TRUSTED_REQUEST_INVALID", "TRUSTED_REQUEST_EXPIRED", "TRUSTED_REQUEST_REPLAY",
      "TRUSTED_REQUEST_SIGNATURE_INVALID", "PHOTO_ADAPTER_TEMPORARY_ERROR"].indexOf(error && error.code) !== -1;
    return errorResponse(safe ? error.code : "PHOTO_ADAPTER_TEMPORARY_ERROR");
  }
}

// =====================================================================
// LI LUAR (Pelajar ITU menjalani Latihan Industri di luar, tinggal di asrama)
// Modul berasingan: tab LI_LUAR_LOG + 2 kolum STUDENTS. Tidak mengubah
// flow OUTING_REQUESTS sedia ada.
// =====================================================================
const LI_LUAR_SHEET = "LI_LUAR_LOG";
const LI_LUAR_HEADERS = [
  "log_id", "tarikh", "student_id", "no_matrik", "nama", "kelas", "tempat_li", "status",
  "masa_keluar", "selfie_keluar_id", "masa_sampai_li", "selfie_sampai_li_id",
  "masa_masuk", "selfie_masuk_id", "ditutup_oleh", "catatan", "updated_at",
  "lokasi_keluar", "gps_keluar", "lokasi_sampai_li", "gps_sampai_li", "lokasi_masuk", "gps_masuk"
];
// Titik parking motor dalam pagar ITU. Check Out / Check In mesti dalam radius ini.
const LI_LUAR_ITU_POINT = { lat: 2.3838333, lng: 102.0891111 };
const LI_LUAR_RADIUS_M = 100;
const LI_LUAR_MAX_ACCURACY_M = 100;

function readLiLuarGps_(payload) {
  const lat = Number(payload && payload.lat);
  const lng = Number(payload && payload.lng);
  const accuracy = Number(payload && payload.accuracy);
  if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180 || (lat === 0 && lng === 0)) {
    throw new Error("Lokasi GPS diperlukan. Sila hidupkan Location dan benarkan akses lokasi.");
  }
  if (!isFinite(accuracy) || accuracy <= 0 || accuracy > LI_LUAR_MAX_ACCURACY_M) {
    throw new Error("Isyarat GPS lemah (ketepatan " + (isFinite(accuracy) ? Math.round(accuracy) : "?") +
      " m). Sila ke kawasan terbuka dan cuba lagi.");
  }
  return { lat: lat, lng: lng, accuracy: Math.round(accuracy) };
}

function liLuarDistanceM_(a, b) {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return Math.round(6371000 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)));
}

function liLuarMapLink_(lokasi) {
  const text = String(lokasi || "").trim();
  return /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(text) ? "https://maps.google.com/?q=" + text : "";
}
const LI_LUAR_STUDENT_FIELDS = ["li_luar_aktif", "li_luar_tempat"];
const LI_LUAR_STATUS = { out: "DI_LUAR", arrived: "SAMPAI_LI", done: "MASUK_ASRAMA", closed: "DITUTUP_WARDEN" };

function isLiLuarOpenStatus_(status) {
  const value = String(status || "").trim().toUpperCase();
  return value === LI_LUAR_STATUS.out || value === LI_LUAR_STATUS.arrived;
}

function isLiLuarFlagOn_(value) {
  return value === true || ["true", "ya", "yes", "1", "aktif"].indexOf(normalizeText_(value)) !== -1;
}

function getLiLuarLogSheet_() {
  const sheet = getSheet_(LI_LUAR_SHEET);
  ensureHeaders_(sheet, LI_LUAR_HEADERS);
  return sheet;
}

function ensureLiLuarStudentColumns_() {
  const sheet = getSheet_(SHEETS.students);
  ensureHeaders_(sheet, LI_LUAR_STUDENT_FIELDS);
  return sheet;
}

function findLiLuarStudentRow_(studentId) {
  const sheet = getSheet_(SHEETS.students);
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return null;
  const headers = values[0].map((header) => String(header).trim());
  const idIndex = headers.indexOf("student_id");
  for (let i = 1; i < values.length; i += 1) {
    if (normalizeText_(values[i][idIndex]) === normalizeText_(studentId)) {
      const record = {};
      headers.forEach((header, index) => { record[header] = values[i][index]; });
      return { sheet: sheet, rowNumber: i + 1, record: record };
    }
  }
  return null;
}

function requireLiLuarStudent_(payload) {
  const studentId = String(payload && payload.student_id || "").trim();
  const noMatrik = String(payload && payload.no_matrik || "").trim();
  if (!studentId || !noMatrik) throw new Error("student_id dan no_matrik diperlukan.");
  const student = findStudentByIdAndMatric_(studentId, noMatrik);
  if (!student || !isActive_(student.status)) throw new Error("Pelajar tidak dijumpai atau tidak aktif.");
  return student;
}

function findOpenLiLuarLog_(studentId) {
  const sheet = getLiLuarLogSheet_();
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return null;
  const headers = values[0].map((header) => String(header).trim());
  const idIndex = headers.indexOf("student_id");
  const statusIndex = headers.indexOf("status");
  for (let i = values.length - 1; i >= 1; i -= 1) {
    if (normalizeText_(values[i][idIndex]) === normalizeText_(studentId) && isLiLuarOpenStatus_(values[i][statusIndex])) {
      const record = {};
      headers.forEach((header, index) => { record[header] = values[i][index]; });
      return { sheet: sheet, rowNumber: i + 1, record: record };
    }
  }
  return null;
}

function toLiLuarText_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, "Asia/Kuala_Lumpur", "yyyy-MM-dd HH:mm:ss");
  }
  return value === null || value === undefined ? "" : String(value);
}

function toLiLuarPublicLog_(record) {
  if (!record) return null;
  return {
    log_id: toLiLuarText_(record.log_id),
    tarikh: normalizeDateKey_(record.tarikh),
    student_id: toLiLuarText_(record.student_id),
    nama: toLiLuarText_(record.nama),
    kelas: toLiLuarText_(record.kelas),
    tempat_li: toLiLuarText_(record.tempat_li),
    status: toLiLuarText_(record.status),
    masa_keluar: toLiLuarText_(record.masa_keluar),
    masa_sampai_li: toLiLuarText_(record.masa_sampai_li),
    masa_masuk: toLiLuarText_(record.masa_masuk),
    ada_selfie_keluar: hasCellValue_(record.selfie_keluar_id),
    ada_selfie_sampai_li: hasCellValue_(record.selfie_sampai_li_id),
    ada_selfie_masuk: hasCellValue_(record.selfie_masuk_id),
    ditutup_oleh: toLiLuarText_(record.ditutup_oleh),
    catatan: toLiLuarText_(record.catatan),
    peta_keluar: liLuarMapLink_(record.lokasi_keluar),
    peta_sampai_li: liLuarMapLink_(record.lokasi_sampai_li),
    peta_masuk: liLuarMapLink_(record.lokasi_masuk),
    gps_keluar: toLiLuarText_(record.gps_keluar),
    gps_sampai_li: toLiLuarText_(record.gps_sampai_li),
    gps_masuk: toLiLuarText_(record.gps_masuk)
  };
}

function decodeLiLuarSelfie_(payload) {
  const mimeType = String(payload && payload.mime_type || "").trim().toLowerCase();
  const imageBase64 = String(payload && payload.image_base64 || "").trim();
  if (["image/jpeg", "image/png", "image/webp"].indexOf(mimeType) === -1) {
    throw new Error("Selfie diperlukan. Sila ambil gambar.");
  }
  if (!imageBase64 || imageBase64.length > 2 * 1024 * 1024 || imageBase64.length % 4 !== 0 ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(imageBase64)) {
    throw new Error("Gambar tidak sah atau terlalu besar.");
  }
  let bytes;
  try {
    bytes = Utilities.base64Decode(imageBase64);
  } catch (error) {
    throw new Error("Gambar tidak sah atau rosak.");
  }
  if (!bytes || !bytes.length || bytes.length > 1500 * 1024) throw new Error("Gambar tidak sah atau terlalu besar.");
  return { bytes: bytes, mimeType: mimeType };
}

function saveLiLuarSelfie_(image, student, stage) {
  const folderId = PropertiesService.getScriptProperties().getProperty("SELFIE_FOLDER_ID");
  if (!folderId) throw new Error("Folder bukti selfie belum disediakan. Hubungi pentadbir.");
  let folder;
  try {
    folder = DriveApp.getFolderById(folderId);
    folder.getName();
  } catch (error) {
    throw new Error("Folder bukti selfie tidak dapat diakses. Hubungi pentadbir.");
  }
  const fileName = "LILUAR_" + stage + "_" + sanitizeFilenamePart_(student.student_id) + "_" +
    Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyyMMdd-HHmmss") + ".jpg";
  const sourceBlob = Utilities.newBlob(image.bytes, image.mimeType, fileName);
  const jpegBlob = image.mimeType === "image/jpeg" ? sourceBlob : sourceBlob.getAs(MimeType.JPEG).setName(fileName);
  const file = folder.createFile(jpegBlob);
  return { file: file, blob: jpegBlob };
}

function sendLiLuarTelegram_(blob, title, student, tempat, timeText, gpsLine) {
  const lines = [
    title,
    "",
    "Nama: " + safeTelegramCaptionValue_(student.nama),
    "Kelas: " + safeTelegramCaptionValue_(student.kelas),
    "Tempat LI: " + safeTelegramCaptionValue_(tempat),
    "Masa: " + safeTelegramCaptionValue_(formatTelegramDateTime_(timeText))
  ];
  if (gpsLine) lines.push(gpsLine);
  const caption = lines.join("\n");
  try {
    const result = blob ? sendTelegramPhoto_(blob, caption) : { ok: sendTelegramMessage_(caption) };
    return Boolean(result && result.ok);
  } catch (error) {
    return false;
  }
}

function getLiLuarStatus(payload) {
  const student = requireLiLuarStudent_(payload);
  if (!isLiLuarFlagOn_(student.li_luar_aktif)) {
    return { eligible: false };
  }
  const open = findOpenLiLuarLog_(student.student_id);
  return {
    eligible: true,
    tempat_li: toLiLuarText_(student.li_luar_tempat),
    open_log: open ? toLiLuarPublicLog_(open.record) : null
  };
}

function liLuarStudentAction_(payload, stage) {
  const student = requireLiLuarStudent_(payload);
  if (!isLiLuarFlagOn_(student.li_luar_aktif)) {
    throw new Error("Anda tidak didaftarkan sebagai pelajar LI Luar. Hubungi Admin.");
  }
  const image = decodeLiLuarSelfie_(payload);
  const gps = readLiLuarGps_(payload);
  const lokasi = gps.lat.toFixed(6) + "," + gps.lng.toFixed(6);
  const jarakItu = liLuarDistanceM_(gps, LI_LUAR_ITU_POINT);
  if ((stage === "KELUAR" || stage === "MASUK") && jarakItu > LI_LUAR_RADIUS_M) {
    throw new Error("Anda berada kira-kira " + jarakItu + " m dari kawasan parking ITU. " +
      (stage === "KELUAR" ? "Check Out" : "Check In") + " hanya dibenarkan dalam " + LI_LUAR_RADIUS_M + " m.");
  }
  const gpsInfo = "±" + gps.accuracy + " m" + (stage === "SAMPAI" ? "" : ", " + jarakItu + " m dari ITU");
  const gpsLine = "📍 Lokasi: https://maps.google.com/?q=" + lokasi + " (" + gpsInfo + ")";

  return withScriptLock_(function () {
    const open = findOpenLiLuarLog_(student.student_id);
    const timestamp = now_();
    let tempat = String(payload.tempat_li || student.li_luar_tempat || "").trim().slice(0, 120);
    let title = "";
    let saved = null;

    if (stage === "KELUAR") {
      if (open) throw new Error("Anda sudah Check Out. Sila Check In dahulu.");
      if (!tempat) throw new Error("Sila isi nama tempat LI.");
      saved = saveLiLuarSelfie_(image, student, stage);
      const record = {
        log_id: "LIL-" + Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyyMMddHHmmss") + "-" +
          sanitizeFilenamePart_(student.student_id),
        tarikh: timestamp.slice(0, 10),
        student_id: student.student_id,
        no_matrik: student.no_matrik,
        nama: student.nama,
        kelas: student.kelas,
        tempat_li: tempat,
        status: LI_LUAR_STATUS.out,
        masa_keluar: timestamp,
        selfie_keluar_id: saved.file.getId(),
        updated_at: timestamp,
        lokasi_keluar: lokasi,
        gps_keluar: gpsInfo
      };
      appendObjectRow_(getLiLuarLogSheet_(), LI_LUAR_HEADERS, record);
      if (normalizeText_(tempat) !== normalizeText_(student.li_luar_tempat)) {
        const studentSheet = ensureLiLuarStudentColumns_();
        const studentRow = findLiLuarStudentRow_(student.student_id);
        if (studentRow) updateRowByHeaders_(studentSheet, studentRow.rowNumber, { li_luar_tempat: tempat });
      }
      title = "🚪 LI LUAR — CHECK OUT (KELUAR ASRAMA)";
    } else if (stage === "SAMPAI") {
      if (!open) throw new Error("Tiada rekod Check Out aktif.");
      if (String(open.record.status).toUpperCase() !== LI_LUAR_STATUS.out) {
        throw new Error("Selfie sampai tempat LI telah dihantar.");
      }
      tempat = toLiLuarText_(open.record.tempat_li);
      saved = saveLiLuarSelfie_(image, student, stage);
      updateRowByHeaders_(open.sheet, open.rowNumber, {
        status: LI_LUAR_STATUS.arrived,
        masa_sampai_li: timestamp,
        selfie_sampai_li_id: saved.file.getId(),
        updated_at: timestamp,
        lokasi_sampai_li: lokasi,
        gps_sampai_li: gpsInfo
      });
      title = "📍 LI LUAR — SAMPAI TEMPAT LI";
    } else if (stage === "MASUK") {
      if (!open) throw new Error("Tiada rekod Check Out aktif.");
      tempat = toLiLuarText_(open.record.tempat_li);
      saved = saveLiLuarSelfie_(image, student, stage);
      updateRowByHeaders_(open.sheet, open.rowNumber, {
        status: LI_LUAR_STATUS.done,
        masa_masuk: timestamp,
        selfie_masuk_id: saved.file.getId(),
        updated_at: timestamp,
        lokasi_masuk: lokasi,
        gps_masuk: gpsInfo
      });
      title = "🏠 LI LUAR — CHECK IN (MASUK ASRAMA)" +
        (hasCellValue_(open.record.selfie_sampai_li_id) ? "" : "\n⚠️ Tiada selfie sampai tempat LI");
    } else {
      throw new Error("Tindakan tidak sah.");
    }

    appendAuditLog("LI_LUAR_" + stage, "", "Student", student.nama || "",
      JSON.stringify({ student_id: String(student.student_id || ""), tempat_li: tempat, lokasi: lokasi, gps: gpsInfo }), "LI_LUAR", String(student.student_id || ""));
    const telegramOk = sendLiLuarTelegram_(saved ? saved.blob : null, title, student, tempat, timestamp, gpsLine);
    const after = findOpenLiLuarLog_(student.student_id);
    return { ok: true, stage: stage, masa: timestamp, telegram_ok: telegramOk, open_log: after ? toLiLuarPublicLog_(after.record) : null };
  }, "Permintaan sedang diproses. Sila cuba sebentar lagi.");
}

function liLuarCheckOut(payload) { return liLuarStudentAction_(payload, "KELUAR"); }
function liLuarArrive(payload) { return liLuarStudentAction_(payload, "SAMPAI"); }
function liLuarCheckIn(payload) { return liLuarStudentAction_(payload, "MASUK"); }

function validateLiLuarStaff_(payload) {
  const data = payload || {};
  const role = normalizeText_(data.role);
  if (role === "admin") {
    const admin = validateAdminCredentials_(data);
    return { role: "Admin", name: (admin && (admin.nama_admin || admin.admin_id)) || "Admin" };
  }
  if (role === "warden") {
    const warden = findActiveWarden_(data.nama_warden || data.warden_name || data.name, data.pin);
    if (warden) return { role: "Warden", name: warden.nama_warden || "" };
  }
  throw new Error("Akses Warden/HEP atau Admin diperlukan.");
}

function getLiLuarMonitoring(payload) {
  validateLiLuarStaff_(payload);
  const today = now_().slice(0, 10);
  const students = getRowsAsObjects_(getSheet_(SHEETS.students))
    .filter((row) => isActive_(row.status) && isLiLuarFlagOn_(row.li_luar_aktif));
  const logs = getRowsAsObjects_(getLiLuarLogSheet_());
  const roster = students.map((student) => {
    const own = logs.filter((log) => normalizeText_(log.student_id) === normalizeText_(student.student_id));
    const open = own.slice().reverse().find((log) => isLiLuarOpenStatus_(log.status)) || null;
    const latest = own.length ? own[own.length - 1] : null;
    const openOut = open ? toLiLuarText_(open.masa_keluar) : "";
    return {
      student_id: toLiLuarText_(student.student_id),
      nama: toLiLuarText_(student.nama),
      kelas: toLiLuarText_(student.kelas),
      tempat_li: toLiLuarText_(student.li_luar_tempat),
      di_luar: Boolean(open),
      lewat_tengah_malam: Boolean(open && openOut && openOut.slice(0, 10) < today),
      log_semasa: toLiLuarPublicLog_(open || latest)
    };
  }).sort((a, b) => (Number(b.lewat_tengah_malam) - Number(a.lewat_tengah_malam)) ||
    (Number(b.di_luar) - Number(a.di_luar)) || a.nama.localeCompare(b.nama));
  const recent = logs.slice(-60).reverse().map(toLiLuarPublicLog_);
  return { generated_at: now_(), today: today, roster: roster, recent_logs: recent };
}

function closeLiLuarByWarden(payload) {
  const staff = validateLiLuarStaff_(payload);
  const studentId = String(payload && payload.student_id || "").trim();
  const catatan = String(payload && payload.catatan || "").trim().slice(0, 300);
  if (!studentId) throw new Error("student_id diperlukan.");
  return withScriptLock_(function () {
    const open = findOpenLiLuarLog_(studentId);
    if (!open) throw new Error("Tiada rekod LI Luar aktif untuk pelajar ini.");
    const timestamp = now_();
    updateRowByHeaders_(open.sheet, open.rowNumber, {
      status: LI_LUAR_STATUS.closed,
      masa_masuk: timestamp,
      ditutup_oleh: staff.role + ": " + staff.name,
      catatan: catatan || "Ditutup manual (lupa Check In)",
      updated_at: timestamp
    });
    appendAuditLog("LI_LUAR_TUTUP_MANUAL", "", staff.role, staff.name,
      JSON.stringify({ student_id: studentId, catatan: catatan }), "LI_LUAR", studentId);
    sendLiLuarTelegram_(null, "✍️ LI LUAR — DITUTUP OLEH " + staff.role.toUpperCase() + " (" + staff.name + ")",
      open.record, toLiLuarText_(open.record.tempat_li), timestamp);
    return { ok: true, masa: timestamp };
  }, "Permintaan sedang diproses. Sila cuba sebentar lagi.");
}

function getLiLuarAdminStudents(payload) {
  validateAdminCredentials_(payload);
  return getRowsAsObjects_(getSheet_(SHEETS.students))
    .filter((row) => isActive_(row.status) && normalizeText_(row.kelas) !== "li")
    .map((row) => ({
      student_id: toLiLuarText_(row.student_id),
      nama: toLiLuarText_(row.nama),
      kelas: toLiLuarText_(row.kelas),
      li_luar_aktif: isLiLuarFlagOn_(row.li_luar_aktif),
      li_luar_tempat: toLiLuarText_(row.li_luar_tempat)
    }))
    .sort((a, b) => a.kelas.localeCompare(b.kelas) || a.nama.localeCompare(b.nama));
}

function setLiLuarStudent(payload) {
  const admin = validateAdminCredentials_(payload);
  const studentId = String(payload && payload.student_id || "").trim();
  const aktif = payload && (payload.aktif === true || payload.aktif === "true");
  if (!studentId) throw new Error("student_id diperlukan.");
  return withScriptLock_(function () {
    const sheet = ensureLiLuarStudentColumns_();
    const found = findLiLuarStudentRow_(studentId);
    if (!found) throw new Error("Pelajar tidak dijumpai.");
    if (!aktif && findOpenLiLuarLog_(studentId)) {
      throw new Error("Pelajar ini masih Check Out. Tutup rekodnya dahulu.");
    }
    updateRowByHeaders_(sheet, found.rowNumber, { li_luar_aktif: aktif ? "TRUE" : "FALSE" });
    const adminName = (admin && (admin.nama_admin || admin.admin_id)) || "Admin";
    appendAuditLog(aktif ? "LI_LUAR_DAFTAR" : "LI_LUAR_BATAL", "", "Admin", adminName,
      JSON.stringify({ student_id: studentId }), "LI_LUAR", studentId);
    return { ok: true, student_id: studentId, li_luar_aktif: aktif };
  }, "Permintaan sedang diproses. Sila cuba sebentar lagi.");
}

// Pencetus berjadual (pasang sekali secara manual: jalankan installLiLuarMidnightTrigger dalam editor GAS).
function liLuarMidnightCheck() {
  const logs = getRowsAsObjects_(getLiLuarLogSheet_()).filter((log) => isLiLuarOpenStatus_(log.status));
  if (!logs.length) return { ok: true, count: 0 };
  const lines = logs.map((log, index) => (index + 1) + ". " + safeTelegramCaptionValue_(log.nama) +
    " (" + safeTelegramCaptionValue_(log.kelas) + ") — keluar " +
    safeTelegramCaptionValue_(formatTelegramDateTime_(toLiLuarText_(log.masa_keluar))));
  sendTelegramMessage_(["🌙 LI LUAR — BELUM CHECK IN (12:00 MALAM)", ""].concat(lines).join("\n"));
  return { ok: true, count: logs.length };
}

function installLiLuarMidnightTrigger() {
  ScriptApp.getProjectTriggers()
    .filter((trigger) => trigger.getHandlerFunction() === "liLuarMidnightCheck")
    .forEach((trigger) => ScriptApp.deleteTrigger(trigger));
  ScriptApp.newTrigger("liLuarMidnightCheck").timeBased().atHour(0).nearMinute(5).everyDays(1)
    .inTimezone("Asia/Kuala_Lumpur").create();
  return "Trigger LI Luar 12 malam dipasang.";
}

// =====================================================================
// SEKATAN PELAJAR (14 Dis 2026)
// Admin menyekat pelajar daripada memohon outing / pulang bermalam untuk
// satu tempoh. Kecemasan dan Cuti Semester TIDAK disekat. Data dalam tab
// SEKATAN. Permohonan pending sedia ada tidak diusik.
// =====================================================================
const SEKATAN_SHEET = "SEKATAN";
const SEKATAN_HEADERS = [
  "sekatan_id", "student_id", "nama", "kelas", "tarikh_mula", "tarikh_tamat", "sebab",
  "status", "dikenakan_oleh", "masa_dikenakan", "ditamatkan_oleh", "masa_ditamatkan", "catatan_tamat",
  "jenis_disekat"
];
const SEKATAN_STATUS = { active: "AKTIF", ended: "TAMAT", endedEarly: "DITAMATKAN_AWAL" };
const SEKATAN_ALLOWED_TYPES = ["KECEMASAN", "CUTI_SEMESTER"];
const SEKATAN_MAX_BATCH = 100;

function getSekatanSheet_() {
  const sheet = getSheet_(SEKATAN_SHEET);
  ensureHeaders_(sheet, SEKATAN_HEADERS);
  return sheet;
}

function sekatanText_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, "Asia/Kuala_Lumpur", "yyyy-MM-dd HH:mm:ss");
  }
  return value === undefined || value === null ? "" : String(value).trim();
}

function sekatanToday_() {
  return formatDate_(new Date());
}

function sekatanRecord_(row) {
  return {
    sekatan_id: sekatanText_(row.sekatan_id),
    student_id: sekatanText_(row.student_id),
    nama: sekatanText_(row.nama),
    kelas: sekatanText_(row.kelas),
    tarikh_mula: normalizeDateKey_(row.tarikh_mula),
    tarikh_tamat: normalizeDateKey_(row.tarikh_tamat),
    sebab: sekatanText_(row.sebab),
    status: sekatanText_(row.status).toUpperCase(),
    dikenakan_oleh: sekatanText_(row.dikenakan_oleh),
    masa_dikenakan: sekatanText_(row.masa_dikenakan),
    ditamatkan_oleh: sekatanText_(row.ditamatkan_oleh),
    masa_ditamatkan: sekatanText_(row.masa_ditamatkan),
    catatan_tamat: sekatanText_(row.catatan_tamat),
    // Kosong = rekod lama: semua jenis kecuali Kecemasan/Cuti Semester disekat.
    jenis_disekat: sekatanText_(row.jenis_disekat).toUpperCase().split(",")
      .map((code) => code.trim()).filter(Boolean)
  };
}

function sekatanCoversType_(record, requestType) {
  const code = String(requestType || "").trim().toUpperCase();
  if (SEKATAN_ALLOWED_TYPES.indexOf(code) !== -1) return false;
  if (!record.jenis_disekat || !record.jenis_disekat.length) return true;
  return record.jenis_disekat.indexOf(code) !== -1;
}

// Senarai jenis outing yang boleh disekat (tidak termasuk Kecemasan & Cuti Semester).
function getSekatanOutingTypes_() {
  let types = [];
  try {
    types = (getOutingTypes() || []).map((t) => ({
      type_code: String(t.type_code || "").trim().toUpperCase(),
      display_name: String(t.display_name || t.type_code || "").trim()
    }));
  } catch (error) {
    types = [];
  }
  if (!types.length) {
    types = [
      { type_code: REQUEST_TYPE.normal, display_name: "Outing Biasa" },
      { type_code: REQUEST_TYPE.weekend, display_name: "Outing Sabtu / Ahad" },
      { type_code: REQUEST_TYPE.overnight, display_name: "Pulang Bermalam" }
    ];
  }
  return types.filter((t) => t.type_code && SEKATAN_ALLOWED_TYPES.indexOf(t.type_code) === -1);
}

function sekatanTypeLabels_(codes) {
  if (!codes || !codes.length) return "Semua outing (kecuali Kecemasan & Cuti Semester)";
  const map = {};
  getSekatanOutingTypes_().forEach((t) => { map[t.type_code] = t.display_name; });
  return codes.map((code) => map[code] || code).join(", ");
}

// AKTIF = sedang berkuat kuasa; AKAN_DATANG = belum mula; selain itu tamat.
function sekatanState_(record, today) {
  if (record.status !== SEKATAN_STATUS.active) return record.status || SEKATAN_STATUS.ended;
  if (record.tarikh_tamat && record.tarikh_tamat < today) return SEKATAN_STATUS.ended;
  if (record.tarikh_mula && record.tarikh_mula > today) return "AKAN_DATANG";
  return SEKATAN_STATUS.active;
}

function findActiveSekatanForStudent_(studentId, records, today) {
  const key = normalizeText_(studentId);
  const list = (records || getRowsAsObjects_(getSekatanSheet_()).map(sekatanRecord_))
    .filter((r) => normalizeText_(r.student_id) === key && sekatanState_(r, today) === SEKATAN_STATUS.active)
    .sort((a, b) => (b.tarikh_tamat || "").localeCompare(a.tarikh_tamat || ""));
  return list[0] || null;
}

function formatSekatanDate_(dateKey) {
  const m = String(dateKey || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? m[3] + "/" + m[2] + "/" + m[1] : String(dateKey || "-");
}

function assertNotSekatan_(student, requestType) {
  if (SEKATAN_ALLOWED_TYPES.indexOf(String(requestType || "").toUpperCase()) !== -1) return;
  let sekatan = null;
  try {
    sekatan = findActiveSekatanForStudent_(student.student_id, null, sekatanToday_());
  } catch (error) {
    sekatan = null; // jika tab SEKATAN bermasalah, jangan ganggu flow asal
  }
  if (sekatan && sekatanCoversType_(sekatan, requestType)) {
    throw new Error("Permohonan anda disekat sehingga " + formatSekatanDate_(sekatan.tarikh_tamat) +
      " (" + (sekatan.sebab || "tindakan disiplin") + "). Jenis permohonan ini tidak dibenarkan dalam tempoh sekatan. Sila hubungi Warden.");
  }
}

function getSekatanStatus(payload) {
  const studentId = String(payload && payload.student_id || "").trim();
  const noMatrik = String(payload && payload.no_matrik || "").trim();
  if (!studentId || !noMatrik) throw new Error("student_id dan no_matrik diperlukan.");
  const student = findStudentByIdAndMatric_(studentId, noMatrik);
  if (!student || !isActive_(student.status)) throw new Error("Pelajar tidak dijumpai atau tidak aktif.");
  const sekatan = findActiveSekatanForStudent_(student.student_id, null, sekatanToday_());
  return sekatan
    ? { disekat: true, tarikh_mula: sekatan.tarikh_mula, tarikh_tamat: sekatan.tarikh_tamat,
        sebab: sekatan.sebab, jenis_dibenarkan: SEKATAN_ALLOWED_TYPES,
        jenis_disekat: sekatan.jenis_disekat, jenis_disekat_label: sekatanTypeLabels_(sekatan.jenis_disekat) }
    : { disekat: false, jenis_dibenarkan: SEKATAN_ALLOWED_TYPES };
}

function getSekatanAdmin(payload) {
  validateAdminCredentials_(payload);
  const today = sekatanToday_();
  const records = getRowsAsObjects_(getSekatanSheet_()).map(sekatanRecord_);
  const students = getRowsAsObjects_(getSheet_(SHEETS.students))
    .filter((row) => isActive_(row.status))
    .map((row) => {
      const active = findActiveSekatanForStudent_(row.student_id, records, today);
      return {
        student_id: sekatanText_(row.student_id),
        nama: sekatanText_(row.nama),
        kelas: sekatanText_(row.kelas),
        disekat: Boolean(active),
        tarikh_tamat: active ? active.tarikh_tamat : ""
      };
    })
    .sort((a, b) => a.kelas.localeCompare(b.kelas) || a.nama.localeCompare(b.nama));
  const list = records
    .map((r) => Object.assign({}, r, { keadaan: sekatanState_(r, today) }))
    .sort((a, b) => {
      const rank = (k) => (k === SEKATAN_STATUS.active ? 0 : k === "AKAN_DATANG" ? 1 : 2);
      return rank(a.keadaan) - rank(b.keadaan) || b.masa_dikenakan.localeCompare(a.masa_dikenakan);
    })
    .slice(0, 300);
  const types = getSekatanOutingTypes_();
  const typeMap = {};
  types.forEach((t) => { typeMap[t.type_code] = t.display_name; });
  list.forEach((r) => {
    r.jenis_disekat_label = r.jenis_disekat.length
      ? r.jenis_disekat.map((code) => typeMap[code] || code).join(", ")
      : "Semua outing";
  });
  return { today: today, students: students, sekatan: list, outing_types: types };
}

function createSekatan(payload) {
  const admin = validateAdminCredentials_(payload);
  const adminName = (admin && (admin.nama_admin || admin.admin_id)) || "Admin";
  let ids = payload && payload.student_ids;
  if (typeof ids === "string") {
    try { ids = JSON.parse(ids); } catch (e) { ids = ids.split(","); }
  }
  ids = (Array.isArray(ids) ? ids : []).map((id) => String(id || "").trim()).filter(Boolean);
  ids = ids.filter((id, index) => ids.indexOf(id) === index);
  if (!ids.length) throw new Error("Pilih sekurang-kurangnya seorang pelajar.");
  if (ids.length > SEKATAN_MAX_BATCH) throw new Error("Maksimum " + SEKATAN_MAX_BATCH + " pelajar sekali gus.");

  const today = sekatanToday_();
  const mula = normalizeDateKey_(payload.tarikh_mula) || today;
  const tamat = normalizeDateKey_(payload.tarikh_tamat);
  const sebab = String(payload.sebab || "").trim().slice(0, 300);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(mula) || !/^\d{4}-\d{2}-\d{2}$/.test(tamat)) {
    throw new Error("Tarikh mula dan tarikh tamat diperlukan.");
  }
  if (tamat < mula) throw new Error("Tarikh tamat mesti sama atau selepas tarikh mula.");
  if (tamat < today) throw new Error("Tarikh tamat sudah berlalu.");
  if (sebab.length < 3) throw new Error("Sebab sekatan wajib diisi.");
  let jenis = payload.jenis_disekat;
  if (typeof jenis === "string") jenis = jenis.split(",");
  const validTypes = getSekatanOutingTypes_().map((t) => t.type_code);
  jenis = (Array.isArray(jenis) ? jenis : []).map((code) => String(code || "").trim().toUpperCase())
    .filter((code, index, arr) => code && arr.indexOf(code) === index && validTypes.indexOf(code) !== -1);
  if (!jenis.length) throw new Error("Pilih sekurang-kurangnya satu jenis outing untuk disekat.");
  const jenisLabel = sekatanTypeLabels_(jenis);

  const result = withScriptLock_(function () {
    const sheet = getSekatanSheet_();
    const records = getRowsAsObjects_(sheet).map(sekatanRecord_);
    const studentRows = getRowsAsObjects_(getSheet_(SHEETS.students));
    const created = [];
    const skipped = [];
    const timestamp = now_();
    ids.forEach((id, index) => {
      const student = studentRows.find((row) => normalizeText_(row.student_id) === normalizeText_(id));
      if (!student || !isActive_(student.status)) {
        skipped.push({ student_id: id, sebab: "Pelajar tidak dijumpai/tidak aktif" });
        return;
      }
      const overlap = records.find((r) => normalizeText_(r.student_id) === normalizeText_(id) &&
        ["AKTIF", "AKAN_DATANG"].indexOf(sekatanState_(r, today)) !== -1);
      if (overlap) {
        skipped.push({ student_id: id, nama: sekatanText_(student.nama), sebab: "Sudah ada sekatan aktif" });
        return;
      }
      const record = {
        sekatan_id: "SKT-" + Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyyMMddHHmmss") + "-" + (index + 1),
        student_id: sekatanText_(student.student_id),
        nama: sekatanText_(student.nama),
        kelas: sekatanText_(student.kelas),
        tarikh_mula: mula,
        tarikh_tamat: tamat,
        sebab: sebab,
        status: SEKATAN_STATUS.active,
        dikenakan_oleh: adminName,
        masa_dikenakan: timestamp,
        jenis_disekat: jenis.join(",")
      };
      appendObjectRow_(sheet, SEKATAN_HEADERS, record);
      appendAuditLog("SEKATAN_DIKENAKAN", "", "Admin", adminName,
        JSON.stringify({ sekatan_id: record.sekatan_id, tarikh_mula: mula, tarikh_tamat: tamat, jenis_disekat: jenis }), "SEKATAN", record.student_id);
      created.push({ sekatan_id: record.sekatan_id, student_id: record.student_id, nama: record.nama, kelas: record.kelas });
    });
    return { created: created, skipped: skipped };
  }, "Permintaan sedang diproses. Sila cuba sebentar lagi.");

  if (result.created.length) {
    const lines = result.created.map((s, i) => (i + 1) + ". " + safeTelegramCaptionValue_(s.nama) +
      " (" + safeTelegramCaptionValue_(s.kelas) + ")");
    sendTelegramMessage_(["⛔ SEKATAN OUTING DIKENAKAN", "",
      "Tempoh: " + formatSekatanDate_(mula) + " hingga " + formatSekatanDate_(tamat),
      "Sebab: " + safeTelegramCaptionValue_(sebab),
      "Oleh: " + safeTelegramCaptionValue_(adminName),
      "Disekat: " + safeTelegramCaptionValue_(jenisLabel),
      "Dibenarkan: Kecemasan, Cuti Semester",
      ""].concat(lines).join("\n"));
  }
  ensureSekatanDailyTrigger_();
  return { ok: true, created: result.created, skipped: result.skipped };
}

function endSekatan(payload) {
  const admin = validateAdminCredentials_(payload);
  const adminName = (admin && (admin.nama_admin || admin.admin_id)) || "Admin";
  const sekatanId = String(payload && payload.sekatan_id || "").trim();
  const catatan = String(payload && payload.catatan || "").trim().slice(0, 300);
  if (!sekatanId) throw new Error("sekatan_id diperlukan.");
  const today = sekatanToday_();
  const ended = withScriptLock_(function () {
    const sheet = getSekatanSheet_();
    const values = sheet.getDataRange().getValues();
    const headers = values[0].map((h) => String(h).trim());
    const idIndex = headers.indexOf("sekatan_id");
    for (let i = 1; i < values.length; i += 1) {
      if (String(values[i][idIndex]).trim() !== sekatanId) continue;
      const row = {};
      headers.forEach((h, idx) => { row[h] = values[i][idx]; });
      const record = sekatanRecord_(row);
      const keadaan = sekatanState_(record, today);
      if (keadaan !== SEKATAN_STATUS.active && keadaan !== "AKAN_DATANG") {
        throw new Error("Sekatan ini sudah tamat.");
      }
      const timestamp = now_();
      updateRowByHeaders_(sheet, i + 1, {
        status: SEKATAN_STATUS.endedEarly,
        ditamatkan_oleh: adminName,
        masa_ditamatkan: timestamp,
        catatan_tamat: catatan || "Ditamatkan awal oleh Admin"
      });
      appendAuditLog("SEKATAN_DITAMATKAN_AWAL", "", "Admin", adminName,
        JSON.stringify({ sekatan_id: sekatanId, catatan: catatan }), "SEKATAN", record.student_id);
      return record;
    }
    throw new Error("Rekod sekatan tidak dijumpai.");
  }, "Permintaan sedang diproses. Sila cuba sebentar lagi.");
  sendTelegramMessage_(["✅ SEKATAN OUTING DITAMATKAN AWAL", "",
    "Pelajar: " + safeTelegramCaptionValue_(ended.nama) + " (" + safeTelegramCaptionValue_(ended.kelas) + ")",
    "Tempoh asal: " + formatSekatanDate_(ended.tarikh_mula) + " hingga " + formatSekatanDate_(ended.tarikh_tamat),
    "Jenis disekat: " + safeTelegramCaptionValue_(sekatanTypeLabels_(ended.jenis_disekat)),
    "Oleh: " + safeTelegramCaptionValue_(adminName),
    catatan ? "Catatan: " + safeTelegramCaptionValue_(catatan) : ""].filter(Boolean).join("\n"));
  return { ok: true, sekatan_id: sekatanId };
}

// Dijalankan setiap hari ~12:15 pagi: tandakan sekatan yang tamat tempoh + Telegram.
function sekatanDailyCheck() {
  const today = sekatanToday_();
  const finished = withScriptLock_(function () {
    const sheet = getSekatanSheet_();
    const values = sheet.getDataRange().getValues();
    if (values.length < 2) return [];
    const headers = values[0].map((h) => String(h).trim());
    const list = [];
    for (let i = 1; i < values.length; i += 1) {
      const row = {};
      headers.forEach((h, idx) => { row[h] = values[i][idx]; });
      const record = sekatanRecord_(row);
      if (record.status === SEKATAN_STATUS.active && record.tarikh_tamat && record.tarikh_tamat < today) {
        updateRowByHeaders_(sheet, i + 1, {
          status: SEKATAN_STATUS.ended,
          ditamatkan_oleh: "SISTEM",
          masa_ditamatkan: now_(),
          catatan_tamat: "Tamat tempoh"
        });
        appendAuditLog("SEKATAN_TAMAT_TEMPOH", "", "System", "SISTEM",
          JSON.stringify({ sekatan_id: record.sekatan_id }), "SEKATAN", record.student_id);
        list.push(record);
      }
    }
    return list;
  }, "Sekatan sedang diproses.");
  if (finished.length) {
    const lines = finished.map((s, i) => (i + 1) + ". " + safeTelegramCaptionValue_(s.nama) +
      " (" + safeTelegramCaptionValue_(s.kelas) + ") — tamat " + formatSekatanDate_(s.tarikh_tamat));
    sendTelegramMessage_(["🔓 SEKATAN OUTING TAMAT TEMPOH", "",
      "Pelajar berikut boleh memohon outing semula:", ""].concat(lines).join("\n"));
  }
  return { ok: true, count: finished.length };
}

function ensureSekatanDailyTrigger_() {
  try {
    const exists = ScriptApp.getProjectTriggers()
      .some((trigger) => trigger.getHandlerFunction() === "sekatanDailyCheck");
    if (!exists) installSekatanDailyTrigger();
  } catch (error) {
    // Jika tiada kebenaran, jalankan installSekatanDailyTrigger secara manual dalam editor GAS.
  }
}

function installSekatanDailyTrigger() {
  ScriptApp.getProjectTriggers()
    .filter((trigger) => trigger.getHandlerFunction() === "sekatanDailyCheck")
    .forEach((trigger) => ScriptApp.deleteTrigger(trigger));
  ScriptApp.newTrigger("sekatanDailyCheck").timeBased().atHour(0).nearMinute(15).everyDays(1)
    .inTimezone("Asia/Kuala_Lumpur").create();
  return "Trigger Sekatan harian dipasang.";
}


// =====================================================================
// LAPORAN ADMIN (14 Dis 2026)
// Endpoint baca sahaja, POST + kelayakan Admin (LI Luar: Admin/Warden).
// Tidak menulis ke mana-mana sheet. Had baris & julat untuk elak beban.
// =====================================================================
const REPORT_MAX_ROWS = 5000;
const REPORT_MAX_RANGE_DAYS = 400;

function reportInt_(value, min, max, label) {
  if (value === "" || value === undefined || value === null) return 0;
  const n = Number(value);
  if (!Number.isInteger(n) || n < min || n > max) throw new Error(label + " tidak sah.");
  return n;
}

function reportDateRange_(data) {
  const start = normalizeDateKey_(data && data.start);
  const end = normalizeDateKey_(data && data.end);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start) || !/^\d{4}-\d{2}-\d{2}$/.test(end)) {
    throw new Error("Tarikh mula dan tarikh akhir diperlukan.");
  }
  if (end < start) throw new Error("Tarikh akhir mesti selepas tarikh mula.");
  const days = (new Date(end + "T00:00:00+08:00") - new Date(start + "T00:00:00+08:00")) / 86400000;
  if (days > REPORT_MAX_RANGE_DAYS) throw new Error("Julat tarikh maksimum " + REPORT_MAX_RANGE_DAYS + " hari.");
  return { start: start, end: end };
}

function reportCell_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, "Asia/Kuala_Lumpur", "yyyy-MM-dd HH:mm:ss");
  }
  return value === undefined || value === null ? "" : String(value);
}

// Muat turun penuh ikut tapisan Rekod Master (tanpa halaman).
function exportAdminRecords(payload) {
  validateAdminCredentials_(payload);
  const data = payload || {};
  const query = normalizeText_(data.search || "");
  const month = reportInt_(data.month, 1, 12, "Bulan");
  const year = reportInt_(data.year, 2000, 2200, "Tahun");
  const kelas = normalizeText_(data.kelas || "");
  const type = normalizeText_(data.jenis_permohonan || "");
  const status = normalizeText_(data.status || "");
  const now = new Date();
  const rolesByName = getWardenApprovalRoleDirectory_();
  const filtered = getRowsAsObjects_(getSheet_(SHEETS.requests))
    .filter((row) => !query || [row.nama, row.no_matrik, row.student_id, row.request_id]
      .some((value) => normalizeText_(value).indexOf(query) !== -1))
    .filter((row) => !kelas || normalizeText_(row.kelas) === kelas)
    .filter((row) => !type || normalizeText_(row.jenis_permohonan) === type)
    .filter((row) => !status || normalizeText_(row.status) === status)
    .filter((row) => {
      if (!month && !year) return true;
      const dateKey = normalizeDateKey_(row.tarikh) || normalizeDateKey_(row.masa_mohon);
      if (!dateKey) return false;
      const parts = dateKey.split("-");
      return (!year || Number(parts[0]) === year) && (!month || Number(parts[1]) === month);
    })
    .sort((l, r) => (parseDateForSort_(l.masa_mohon || l.tarikh) || new Date(0)) -
      (parseDateForSort_(r.masa_mohon || r.tarikh) || new Date(0)));
  const truncated = filtered.length > REPORT_MAX_ROWS;
  const rows = filtered.slice(0, REPORT_MAX_ROWS).map((row) => {
    const rec = toAdminOperationalRecord_(row, now, rolesByName);
    return {
      request_id: reportCell_(rec.request_id), tarikh: normalizeDateKey_(rec.tarikh),
      jenis_permohonan: reportCell_(rec.jenis_permohonan), no_matrik: reportCell_(rec.no_matrik),
      nama: reportCell_(rec.nama), kelas: reportCell_(rec.kelas), tujuan: reportCell_(rec.tujuan),
      lokasi: reportCell_(rec.lokasi), status: reportCell_(rec.status),
      masa_mohon: reportCell_(rec.masa_mohon), masa_approve: reportCell_(rec.masa_approve),
      diluluskan_oleh: reportCell_(rec.warden_approve_by),
      peranan_pelulus: rec.warden_approve_by ? reportCell_(rec.warden_approve_role) : "",
      masa_keluar: reportCell_(rec.masa_keluar),
      masa_masuk: reportCell_(rec.masa_masuk), tarikh_balik: reportCell_(rec.tarikh_balik),
      masa_balik_dijangka: reportCell_(rec.masa_balik_dijangka), lewat: rec.lewat ? "Ya" : "Tidak",
      tempoh: reportCell_(rec.duration)
    };
  });
  return { generated_at: now_(), total: filtered.length, truncated: truncated, records: rows };
}

// Senarai pelajar lewat bagi satu bulan.
function getAdminLateReport(payload) {
  validateAdminCredentials_(payload);
  const data = payload || {};
  const nowDate = new Date();
  const month = reportInt_(data.month, 1, 12, "Bulan") || Number(Utilities.formatDate(nowDate, "Asia/Kuala_Lumpur", "M"));
  const year = reportInt_(data.year, 2000, 2200, "Tahun") || Number(Utilities.formatDate(nowDate, "Asia/Kuala_Lumpur", "yyyy"));
  const kelas = normalizeText_(data.kelas || "");
  const ignored = [STATUS.rejected, STATUS.studentCancelled];
  const rolesByName = getWardenApprovalRoleDirectory_();
  const students = {};
  getRowsAsObjects_(getSheet_(SHEETS.requests))
    .filter((row) => isStatsRecordInMonth_(row, month, year))
    .filter((row) => !kelas || normalizeText_(row.kelas) === kelas)
    .filter((row) => ignored.indexOf(String(row.status || "").trim()) === -1)
    .forEach((row) => {
      const rec = toAdminOperationalRecord_(row, nowDate, rolesByName);
      if (!rec.lewat) return;
      let minit = null;
      try {
        const target = resolveExpectedReturnTarget_(row);
        const masuk = parseDateForSort_(row.masa_masuk);
        if (target && target.valid && masuk) minit = Math.max(0, Math.round((masuk.getTime() - target.target_ms) / 60000));
      } catch (error) { minit = null; }
      const key = normalizeText_(row.student_id || row.no_matrik || row.nama) || "unknown";
      if (!students[key]) {
        students[key] = { nama: reportCell_(row.nama), kelas: reportCell_(row.kelas),
          no_matrik: reportCell_(row.no_matrik), kali: 0, jumlah_minit: 0, belum_masuk: 0, rekod: [] };
      }
      const s = students[key];
      s.kali += 1;
      if (minit !== null) s.jumlah_minit += minit;
      if (!row.masa_masuk) s.belum_masuk += 1;
      s.rekod.push({
        tarikh: normalizeDateKey_(row.tarikh), jenis_permohonan: reportCell_(row.jenis_permohonan),
        dijangka: reportCell_(rec.expected_return_at), masa_masuk: reportCell_(rec.masa_masuk),
        minit_lewat: minit, status: reportCell_(row.status),
        lulus_oleh: reportCell_(rec.warden_approve_by),
        lulus_peranan: rec.warden_approve_by ? reportCell_(rec.warden_approve_role) : ""
      });
    });
  const list = Object.keys(students).map((k) => students[k])
    .sort((a, b) => b.kali - a.kali || b.jumlah_minit - a.jumlah_minit || a.nama.localeCompare(b.nama));
  return { generated_at: now_(), month: month, year: year, kelas: data.kelas || "", students: list };
}

// Laporan LI Luar ikut julat tarikh (Admin atau Warden/HEP).
function getLiLuarReport(payload) {
  validateLiLuarStaff_(payload);
  const range = reportDateRange_(payload);
  const studentId = normalizeText_(payload && payload.student_id || "");
  const logs = getRowsAsObjects_(getLiLuarLogSheet_())
    .map(toLiLuarPublicLog_)
    .filter((log) => log && log.tarikh >= range.start && log.tarikh <= range.end)
    .filter((log) => !studentId || normalizeText_(log.student_id) === studentId)
    .sort((a, b) => (a.tarikh + a.masa_keluar).localeCompare(b.tarikh + b.masa_keluar));
  const summary = {};
  logs.forEach((log) => {
    const key = normalizeText_(log.student_id);
    if (!summary[key]) {
      summary[key] = { student_id: log.student_id, nama: log.nama, kelas: log.kelas, tempat_li: log.tempat_li,
        hari: {}, keluar: 0, sampai_li: 0, masuk: 0, ditutup_warden: 0, lepas_tengah_malam: 0 };
    }
    const s = summary[key];
    s.hari[log.tarikh] = true;
    if (log.masa_keluar) s.keluar += 1;
    if (log.masa_sampai_li) s.sampai_li += 1;
    if (String(log.status).toUpperCase() === LI_LUAR_STATUS.done) s.masuk += 1;
    if (String(log.status).toUpperCase() === LI_LUAR_STATUS.closed) s.ditutup_warden += 1;
    const keluarHari = String(log.masa_keluar || "").slice(0, 10);
    const masukHari = String(log.masa_masuk || "").slice(0, 10);
    if (keluarHari && ((masukHari && masukHari > keluarHari) || (!masukHari && keluarHari < formatDate_(new Date())))) {
      s.lepas_tengah_malam += 1;
    }
    if (log.tempat_li) s.tempat_li = log.tempat_li;
  });
  const ringkasan = Object.keys(summary).map((k) => {
    const s = summary[k];
    return { student_id: s.student_id, nama: s.nama, kelas: s.kelas, tempat_li: s.tempat_li,
      hari_keluar: Object.keys(s.hari).length, keluar: s.keluar, sampai_li: s.sampai_li, masuk: s.masuk,
      ditutup_warden: s.ditutup_warden, lepas_tengah_malam: s.lepas_tengah_malam };
  }).sort((a, b) => a.kelas.localeCompare(b.kelas) || a.nama.localeCompare(b.nama));
  const butiran = logs.slice(0, REPORT_MAX_ROWS).map((log) => ({
    tarikh: log.tarikh, student_id: log.student_id, nama: log.nama, kelas: log.kelas, tempat_li: log.tempat_li,
    status: log.status, masa_keluar: log.masa_keluar, masa_sampai_li: log.masa_sampai_li, masa_masuk: log.masa_masuk,
    ada_selfie_keluar: log.ada_selfie_keluar, ada_selfie_sampai_li: log.ada_selfie_sampai_li, ada_selfie_masuk: log.ada_selfie_masuk,
    peta_keluar: log.peta_keluar, peta_sampai_li: log.peta_sampai_li, peta_masuk: log.peta_masuk,
    ditutup_oleh: log.ditutup_oleh, catatan: log.catatan
  }));
  return { generated_at: now_(), start: range.start, end: range.end, ringkasan: ringkasan,
    butiran: butiran, truncated: logs.length > REPORT_MAX_ROWS };
}

// =====================================================================
// eSLOT — HUKUMAN SLOT (19 Dis 2026)
// App berasingan (eslot/) yang berkongsi GAS + spreadsheet eOuting.
// v1.2.0 (30 Dis 2026): tarikh bebas (bukan Sabtu/Ahad sahaja) + jenis hukuman setiap tarikh:
//   BERTUGAS (lapor diri + gambar, macam sebelum ini) atau SEKAT_OUTING (tiada tugas, outing disekat).
//   Rekod lama tanpa jenis = BERTUGAS. Slot ganti = hari sama minggu berikutnya; sekat outing
//   minggu slot asal ikut dipindah bersama slot ganti.
// HEP/Admin tetapkan pelatih bermasalah bertugas. Tugas setiap pelatih
// ditentukan oleh HEP (kolum tugas); kosong = bertugas di reban (rekod lama).
// Pelatih (dalam eSlot, ganti gambar ke grup WhatsApp):
//   1. Lapor diri — selfie + GPS. Reban: di Unit Biosekuriti. Tugas lain: di tempat tugas dalam kawasan ITU.
//   2. Gambar bertugas (tugas reban: pilih reban 1-10) — gambar + GPS.
//   3. Gambar habis kerja — gambar + GPS. Status SELESAI.
// Tiada pengesahan staf diwajibkan. Tidak lapor sebelum tamat waktu lapor =
// TIDAK_HADIR + slot ganti automatik pada hujung minggu berikutnya.
// Pelatih yang ada slot TIDAK boleh mohon outing pada hujung minggu slot
// (kecuali Kecemasan & Cuti Semester) — dikuatkuasa dalam submitRequest.
// Data dalam tab HUKUMAN_SLOT: satu baris = satu slot (seorang pelatih, satu tarikh).
// =====================================================================
const HUKUMAN_SHEET = "HUKUMAN_SLOT";
const HUKUMAN_HEADERS = [
  "slot_id", "kumpulan_id", "student_id", "no_matrik", "nama", "kelas", "tarikh", "sebab", "status",
  "dikenakan_oleh", "masa_dikenakan", "ganti_untuk", "slot_ganti_id", "reban",
  "masa_lapor", "selfie_lapor_id", "lokasi_lapor", "gps_lapor",
  "masa_bertugas", "selfie_bertugas_id", "lokasi_bertugas", "gps_bertugas",
  "masa_habis", "selfie_habis_id", "lokasi_habis", "gps_habis",
  "diselesaikan_oleh", "masa_diselesaikan", "catatan", "updated_at", "tugas", "jenis"
];
const HUKUMAN_JENIS = { bertugas: "BERTUGAS", sekat: "SEKAT_OUTING" };
const HUKUMAN_PAPAR_HARI = 7; // pengumuman/ticker: hari ini + 6 hari
const HUKUMAN_STATUS = {
  scheduled: "DIJADUALKAN",
  reported: "LAPOR_DIRI",
  working: "BERTUGAS",
  done: "SELESAI",
  absent: "TIDAK_HADIR",
  incomplete: "TIDAK_LENGKAP",
  cancelled: "DIBATALKAN"
};
// Waktu hukuman: awal pagi hingga tengah hari.
const HUKUMAN_LAPOR_MULA = "06:00";   // lapor diri dibuka
const HUKUMAN_LAPOR_TAMAT = "12:00";  // selepas ini belum lapor = TIDAK_HADIR + slot ganti
const HUKUMAN_HABIS_TAMAT = "14:00";  // had hantar gambar bertugas / habis kerja; selepas ini = TIDAK_LENGKAP
// Unit Biosekuriti (2°23'08.0"N 102°05'12.6"E). Lapor diri mesti dalam radius ini.
const HUKUMAN_BIOSEKURITI_POINT = { lat: 2.3855556, lng: 102.0868333 };
const HUKUMAN_BIOSEKURITI_RADIUS_M = 150;
const HUKUMAN_JUMLAH_REBAN = 10;
const HUKUMAN_TUGAS_REBAN = "Bertugas di reban";
const HUKUMAN_TUGAS_MAX = 80;
// Tugas selain reban: lapor di tempat tugas, dalam kawasan ITU (jarak dari Unit Biosekuriti).
const HUKUMAN_KAWASAN_RADIUS_M = 1000;
const HUKUMAN_ALLOWED_TYPES = ["KECEMASAN", "CUTI_SEMESTER"];
const HUKUMAN_MAX_BATCH = 100;
const HUKUMAN_MAX_DATES = 31;
const HUKUMAN_OPEN_STATUSES = ["DIJADUALKAN", "LAPOR_DIRI", "BERTUGAS"];

function getHukumanSheet_() {
  const sheet = getSheet_(HUKUMAN_SHEET);
  ensureHeaders_(sheet, HUKUMAN_HEADERS);
  return sheet;
}

function hukumanText_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, "Asia/Kuala_Lumpur", "yyyy-MM-dd HH:mm:ss");
  }
  return value === undefined || value === null ? "" : String(value).trim();
}

function hukumanTugas_(value) {
  return hukumanText_(value).replace(/\s+/g, " ").slice(0, HUKUMAN_TUGAS_MAX).trim() || HUKUMAN_TUGAS_REBAN;
}

function hukumanIsReban_(tugas) {
  return normalizeText_(hukumanTugas_(tugas)) === normalizeText_(HUKUMAN_TUGAS_REBAN);
}

function hukumanJenis_(value) {
  return hukumanText_(value).toUpperCase() === HUKUMAN_JENIS.sekat ? HUKUMAN_JENIS.sekat : HUKUMAN_JENIS.bertugas;
}

function hukumanRecord_(row) {
  return {
    jenis: hukumanJenis_(row.jenis),
    slot_id: hukumanText_(row.slot_id),
    kumpulan_id: hukumanText_(row.kumpulan_id),
    student_id: hukumanText_(row.student_id),
    nama: hukumanText_(row.nama),
    kelas: hukumanText_(row.kelas),
    tarikh: normalizeDateKey_(row.tarikh),
    sebab: hukumanText_(row.sebab),
    status: hukumanText_(row.status).toUpperCase() || HUKUMAN_STATUS.scheduled,
    dikenakan_oleh: hukumanText_(row.dikenakan_oleh),
    masa_dikenakan: hukumanText_(row.masa_dikenakan),
    ganti_untuk: hukumanText_(row.ganti_untuk),
    slot_ganti_id: hukumanText_(row.slot_ganti_id),
    tugas: hukumanTugas_(row.tugas),
    tugas_reban: hukumanIsReban_(row.tugas),
    reban: hukumanText_(row.reban),
    masa_lapor: hukumanText_(row.masa_lapor),
    masa_bertugas: hukumanText_(row.masa_bertugas),
    masa_habis: hukumanText_(row.masa_habis),
    ada_selfie_lapor: hasCellValue_(row.selfie_lapor_id),
    ada_selfie_bertugas: hasCellValue_(row.selfie_bertugas_id),
    ada_selfie_habis: hasCellValue_(row.selfie_habis_id),
    peta_lapor: liLuarMapLink_(row.lokasi_lapor),
    peta_bertugas: liLuarMapLink_(row.lokasi_bertugas),
    peta_habis: liLuarMapLink_(row.lokasi_habis),
    gps_lapor: hukumanText_(row.gps_lapor),
    gps_bertugas: hukumanText_(row.gps_bertugas),
    gps_habis: hukumanText_(row.gps_habis),
    diselesaikan_oleh: hukumanText_(row.diselesaikan_oleh),
    masa_diselesaikan: hukumanText_(row.masa_diselesaikan),
    catatan: hukumanText_(row.catatan),
    updated_at: hukumanText_(row.updated_at)
  };
}

// Untuk pengumuman (semua pengguna log masuk): tiada no. matrik / sebab / lokasi.
function hukumanPublicRecord_(record) {
  return { nama: record.nama, kelas: record.kelas, tarikh: record.tarikh, status: record.status, reban: record.reban, tugas: record.tugas, jenis: record.jenis };
}

function hukumanToday_() {
  return formatDate_(new Date());
}

function hukumanNowHm_() {
  return Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "HH:mm");
}

function hukumanDayOfWeek_(dateKey) {
  return new Date(dateKey + "T12:00:00+08:00").getDay();
}

function hukumanAddDays_(dateKey, days) {
  const date = new Date(dateKey + "T12:00:00+08:00");
  date.setDate(date.getDate() + days);
  return formatDate_(date);
}

// Sabtu & Ahad bagi hujung minggu yang mengandungi tarikh slot.
function hukumanWeekendKeys_(dateKey) {
  const saturday = hukumanDayOfWeek_(dateKey) === 0 ? hukumanAddDays_(dateKey, -1) : dateKey;
  return [saturday, hukumanAddDays_(saturday, 1)];
}

function hukumanDiffDays_(fromKey, toKey) {
  return Math.round((new Date(toKey + "T12:00:00+08:00") - new Date(fromKey + "T12:00:00+08:00")) / 86400000);
}

// Tarikh outing disekat oleh satu rekod: BERTUGAS pada Sabtu/Ahad = seluruh hujung minggu (macam sebelum ini);
// selain itu tarikh rekod sahaja.
function hukumanBlockedKeys_(record) {
  if (!record || !record.tarikh) return [];
  const day = hukumanDayOfWeek_(record.tarikh);
  if (record.jenis !== HUKUMAN_JENIS.sekat && (day === 0 || day === 6)) return hukumanWeekendKeys_(record.tarikh);
  return [record.tarikh];
}

// Julat paparan pengumuman/ticker: hari ini hingga 6 hari ke depan.
function hukumanPaparRange_(today) {
  const keys = [];
  for (let i = 0; i < HUKUMAN_PAPAR_HARI; i += 1) keys.push(hukumanAddDays_(today, i));
  return keys;
}

// Hujung minggu semasa (jika hari ini Sabtu/Ahad) atau yang akan datang.
function hukumanCurrentWeekend_(today) {
  const day = hukumanDayOfWeek_(today);
  if (day === 6 || day === 0) return hukumanWeekendKeys_(today);
  return hukumanWeekendKeys_(hukumanAddDays_(today, 6 - day));
}

function readHukumanRecords_() {
  return getRowsAsObjects_(getHukumanSheet_()).map(hukumanRecord_);
}

function findHukumanRow_(slotId) {
  const sheet = getHukumanSheet_();
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return null;
  const headers = values[0].map((header) => String(header).trim());
  const idIndex = headers.indexOf("slot_id");
  for (let i = 1; i < values.length; i += 1) {
    if (String(values[i][idIndex]).trim() === String(slotId).trim()) {
      const row = {};
      headers.forEach((header, index) => { row[header] = values[i][index]; });
      return { sheet: sheet, rowNumber: i + 1, row: row, record: hukumanRecord_(row) };
    }
  }
  return null;
}

function validateHukumanStaff_(payload) {
  const data = payload || {};
  const role = normalizeText_(data.role);
  if (role === "admin") {
    const admin = validateAdminCredentials_(data);
    return { role: "Admin", name: (admin && (admin.nama_admin || admin.admin_id)) || "Admin", canAssign: true };
  }
  if (role === "warden") {
    const warden = findActiveWarden_(data.nama_warden || data.warden_name || data.name, data.pin);
    if (warden) {
      const isHep = deriveWardenStaffRole(warden) === "HEP";
      // Warden: pantau dashboard sahaja. HEP (dan Admin): tetapkan slot & tindakan atas slot.
      return { role: isHep ? "HEP" : "Warden", name: warden.nama_warden || "", canAssign: isHep };
    }
  }
  throw new Error("Akses staf (Warden/HEP) atau Admin diperlukan.");
}

function requireHukumanAssigner_(payload) {
  const staff = validateHukumanStaff_(payload);
  if (!staff.canAssign) throw new Error("Hanya HEP atau Admin boleh menetapkan / membatalkan hukuman slot.");
  return staff;
}

// Slot ganti: hari yang sama minggu berikutnya (dan seterusnya) yang pelatih belum ada rekod.
function hukumanNextFreeDate_(records, studentId, fromDate, today) {
  const key = normalizeText_(studentId);
  const taken = records.filter((r) => normalizeText_(r.student_id) === key && r.status !== HUKUMAN_STATUS.cancelled)
    .map((r) => r.tarikh);
  let d = hukumanAddDays_(fromDate, 7);
  while (d < today) d = hukumanAddDays_(d, 7);
  for (let i = 0; i < 52; i += 1) {
    if (taken.indexOf(d) === -1) return d;
    d = hukumanAddDays_(d, 7);
  }
  return "";
}

function hukumanSlotId_(studentId, dateKey) {
  return "HS-" + Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyyMMddHHmmss") + "-" +
    sanitizeFilenamePart_(studentId) + "-" + String(dateKey).replace(/-/g, "");
}

function hukumanCreateGanti_(sheet, records, asal, by, timestamp, today) {
  const tarikh = hukumanNextFreeDate_(records, asal.student_id, asal.tarikh, today);
  if (!tarikh) return null;
  const record = {
    slot_id: hukumanSlotId_(asal.student_id, tarikh),
    kumpulan_id: asal.kumpulan_id,
    student_id: asal.student_id,
    no_matrik: asal.no_matrik || "",
    nama: asal.nama,
    kelas: asal.kelas,
    tarikh: tarikh,
    sebab: "Slot ganti (tidak hadir " + formatSekatanDate_(asal.tarikh) + "): " + String(asal.sebab || "").slice(0, 200),
    status: HUKUMAN_STATUS.scheduled,
    dikenakan_oleh: by,
    masa_dikenakan: timestamp,
    ganti_untuk: asal.slot_id,
    tugas: hukumanTugas_(asal.tugas),
    jenis: HUKUMAN_JENIS.bertugas,
    updated_at: timestamp
  };
  appendObjectRow_(sheet, HUKUMAN_HEADERS, record);
  const created = hukumanRecord_(record);
  records.push(created);
  hukumanPindahSekat_(sheet, records, asal, created, by, timestamp, today);
  return created;
}

// Sekat outing (kumpulan sama, minggu sama Isnin-Ahad dengan slot asal) ikut dipindah ke minggu slot ganti.
function hukumanPindahSekat_(sheet, records, asal, ganti, by, timestamp, today) {
  const key = normalizeText_(asal.student_id);
  const dow = (hukumanDayOfWeek_(asal.tarikh) + 6) % 7; // Isnin = 0
  const isnin = hukumanAddDays_(asal.tarikh, -dow);
  const ahad = hukumanAddDays_(isnin, 6);
  const shift = Math.ceil(hukumanDiffDays_(asal.tarikh, ganti.tarikh) / 7) * 7;
  if (shift <= 0) return [];
  const moved = [];
  records.filter((r) => normalizeText_(r.student_id) === key && r.jenis === HUKUMAN_JENIS.sekat &&
      r.status !== HUKUMAN_STATUS.cancelled && r.kumpulan_id === asal.kumpulan_id && r.tarikh >= isnin && r.tarikh <= ahad)
    .forEach((r) => {
      const tarikh = hukumanAddDays_(r.tarikh, shift);
      if (tarikh < today) return;
      const ada = records.some((x) => normalizeText_(x.student_id) === key && x.tarikh === tarikh && x.status !== HUKUMAN_STATUS.cancelled);
      if (ada) return;
      const row = {
        slot_id: hukumanSlotId_(asal.student_id, tarikh),
        kumpulan_id: asal.kumpulan_id,
        student_id: asal.student_id,
        no_matrik: asal.no_matrik || "",
        nama: asal.nama,
        kelas: asal.kelas,
        tarikh: tarikh,
        sebab: "Sekat outing (ikut slot ganti " + formatSekatanDate_(ganti.tarikh) + "): " + String(asal.sebab || "").replace(/^Slot ganti \([^)]*\): /, "").slice(0, 200),
        status: HUKUMAN_STATUS.scheduled,
        dikenakan_oleh: by,
        masa_dikenakan: timestamp,
        ganti_untuk: asal.slot_id,
        tugas: "-",
        jenis: HUKUMAN_JENIS.sekat,
        updated_at: timestamp
      };
      appendObjectRow_(sheet, HUKUMAN_HEADERS, row);
      const rec = hukumanRecord_(row);
      records.push(rec);
      moved.push(rec);
    });
  return moved;
}

// Proses automatik: belum lapor selepas HUKUMAN_LAPOR_TAMAT = TIDAK_HADIR + slot ganti;
// sudah lapor tetapi tiada gambar habis selepas HUKUMAN_HABIS_TAMAT = TIDAK_LENGKAP.
// Dipanggil oleh trigger berjadual dan secara malas setiap kali dashboard/status dibaca.
function hukumanAutoProses_() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return { ok: false, skipped: true };
  try {
    const sheet = getHukumanSheet_();
    const values = sheet.getDataRange().getValues();
    if (values.length < 2) return { ok: true, tidak_hadir: 0, tidak_lengkap: 0 };
    const headers = values[0].map((h) => String(h).trim());
    const rows = values.slice(1).map((v, i) => {
      const row = {};
      headers.forEach((h, idx) => { row[h] = v[idx]; });
      return { rowNumber: i + 2, row: row, record: hukumanRecord_(row) };
    });
    const records = rows.map((r) => Object.assign({}, r.record, { no_matrik: hukumanText_(r.row.no_matrik) }));
    const today = hukumanToday_();
    const hm = hukumanNowHm_();
    const timestamp = now_();
    const absent = [];
    let incomplete = 0;
    rows.forEach((item) => {
      const r = item.record;
      if (!r.tarikh) return;
      if (r.jenis === HUKUMAN_JENIS.sekat) {
        // Tiada tugas: selepas tarikh berlalu, tanda SELESAI.
        if (r.status === HUKUMAN_STATUS.scheduled && r.tarikh < today) {
          updateRowByHeaders_(sheet, item.rowNumber, {
            status: HUKUMAN_STATUS.done, diselesaikan_oleh: "Sistem (auto)", masa_diselesaikan: timestamp,
            catatan: "Sekat outing tamat", updated_at: timestamp
          });
        }
        return;
      }
      const pastLapor = r.tarikh < today || (r.tarikh === today && hm >= HUKUMAN_LAPOR_TAMAT);
      const pastHabis = r.tarikh < today || (r.tarikh === today && hm >= HUKUMAN_HABIS_TAMAT);
      if (r.status === HUKUMAN_STATUS.scheduled && pastLapor) {
        const asal = Object.assign({}, r, { no_matrik: hukumanText_(item.row.no_matrik) });
        const ganti = hukumanCreateGanti_(sheet, records, asal, "Sistem (auto)", timestamp, today);
        updateRowByHeaders_(sheet, item.rowNumber, {
          status: HUKUMAN_STATUS.absent,
          slot_ganti_id: ganti ? ganti.slot_id : "",
          diselesaikan_oleh: "Sistem (auto)",
          masa_diselesaikan: timestamp,
          catatan: "Tidak lapor diri sebelum " + HUKUMAN_LAPOR_TAMAT + (ganti ? ". Slot ganti: " + formatSekatanDate_(ganti.tarikh) : ""),
          updated_at: timestamp
        });
        appendAuditLog("HUKUMAN_SLOT_AUTO_TIDAK_HADIR", "", "System", "eSlot",
          JSON.stringify({ slot_id: r.slot_id, ganti: ganti ? ganti.slot_id : "" }), "HUKUMAN_SLOT", r.slot_id);
        absent.push({ r: r, ganti: ganti });
      } else if ((r.status === HUKUMAN_STATUS.reported || r.status === HUKUMAN_STATUS.working) && pastHabis) {
        updateRowByHeaders_(sheet, item.rowNumber, {
          status: HUKUMAN_STATUS.incomplete,
          catatan: "Tiada gambar habis kerja sebelum " + HUKUMAN_HABIS_TAMAT,
          updated_at: timestamp
        });
        incomplete += 1;
      }
    });
    if (absent.length) {
      try {
        sendTelegramMessage_(["❌ eSLOT — TIDAK HADIR HUKUMAN SLOT (SLOT GANTI DITAMBAH)", ""].concat(absent.map((a, i) =>
          (i + 1) + ". " + safeTelegramCaptionValue_(a.r.nama) + " (" + safeTelegramCaptionValue_(a.r.kelas) + ") — " +
          formatSekatanDate_(a.r.tarikh) + (a.ganti ? " → ganti " + formatSekatanDate_(a.ganti.tarikh) : ""))).join("\n"));
      } catch (error) { /* best-effort */ }
    }
    return { ok: true, tidak_hadir: absent.length, tidak_lengkap: incomplete };
  } finally {
    lock.releaseLock();
  }
}

function hukumanAutoProsesSafe_() {
  try { hukumanAutoProses_(); } catch (error) { /* jangan ganggu bacaan */ }
}

// Trigger berjadual (pasang sekali: jalankan installHukumanSlotTrigger dalam editor GAS).
function hukumanSlotHourly() {
  return hukumanAutoProses_();
}

function installHukumanSlotTrigger() {
  ScriptApp.getProjectTriggers()
    .filter((trigger) => trigger.getHandlerFunction() === "hukumanSlotHourly")
    .forEach((trigger) => ScriptApp.deleteTrigger(trigger));
  ScriptApp.newTrigger("hukumanSlotHourly").timeBased().everyHours(1).create();
  return "Trigger eSlot setiap jam dipasang.";
}

// Dipanggil oleh submitRequest. Tidak menyekat jika tab HUKUMAN_SLOT bermasalah.
function assertNotHukumanSlot_(student, requestType, payload) {
  const code = String(requestType || "").trim().toUpperCase();
  if (HUKUMAN_ALLOWED_TYPES.indexOf(code) !== -1) return;
  let records = [];
  try {
    records = readHukumanRecords_();
  } catch (error) {
    return;
  }
  const today = hukumanToday_();
  const start = normalizeDateKey_(payload && payload.tarikh) || today;
  const end = normalizeDateKey_(payload && payload.tarikh_balik) || start;
  const key = normalizeText_(student.student_id);
  const hit = records
    .filter((r) => normalizeText_(r.student_id) === key && r.status !== HUKUMAN_STATUS.cancelled && r.tarikh)
    .map((r) => ({ r: r, day: hukumanBlockedKeys_(r).filter((day) => day >= start && day <= end).sort()[0] }))
    .filter((x) => x.day)
    .sort((a, b) => a.day.localeCompare(b.day))[0];
  if (hit) {
    const jenis = hit.r.jenis === HUKUMAN_JENIS.sekat ? "sekatan outing" : "hukuman slot (" + hit.r.tugas + ")";
    throw new Error("Anda dikenakan " + jenis + " pada " + formatSekatanDate_(hit.day) +
      ". Outing pada tarikh tersebut tidak dibenarkan (kecuali Kecemasan / Cuti Semester). Sila hubungi HEP.");
  }
}

function hukumanStudentSummary_(records, studentId, today) {
  const key = normalizeText_(studentId);
  const mine = records.filter((r) => normalizeText_(r.student_id) === key && r.status !== HUKUMAN_STATUS.cancelled)
    .sort((a, b) => a.tarikh.localeCompare(b.tarikh));
  const own = mine.filter((r) => r.jenis !== HUKUMAN_JENIS.sekat);
  const upcoming = own.filter((r) => r.tarikh >= today && HUKUMAN_OPEN_STATUSES.indexOf(r.status) !== -1);
  const blocked = [];
  mine.forEach((r) => hukumanBlockedKeys_(r).forEach((d) => { if (d >= today && blocked.indexOf(d) === -1) blocked.push(d); }));
  blocked.sort();
  // Serasi dengan eOuting lama: pasangan [Sabtu, Ahad] bagi tarikh hujung minggu yang disekat.
  const weekends = [];
  blocked.forEach((d) => {
    const day = hukumanDayOfWeek_(d);
    if (day !== 0 && day !== 6) return;
    const saturday = hukumanWeekendKeys_(d)[0];
    if (weekends.indexOf(saturday) === -1) weekends.push(saturday);
  });
  return {
    jumlah: own.length,
    selesai: own.filter((r) => r.status === HUKUMAN_STATUS.done).length,
    tidak_hadir: own.filter((r) => r.status === HUKUMAN_STATUS.absent).length,
    tidak_lengkap: own.filter((r) => r.status === HUKUMAN_STATUS.incomplete).length,
    baki: upcoming.length,
    sekat_akan_datang: mine.filter((r) => r.jenis === HUKUMAN_JENIS.sekat && r.tarikh >= today).length,
    sedang_hukuman: blocked.length > 0,
    slot_akan_datang: upcoming,
    tarikh_disekat: blocked,
    hujung_minggu_disekat: weekends.sort().map((saturday) => [saturday, hukumanAddDays_(saturday, 1)])
  };
}

// Pelajar: status hukuman sendiri (dipanggil oleh eSlot dan eOuting).
function getHukumanSlotStatus(payload) {
  const student = requireLiLuarStudent_(payload);
  hukumanAutoProsesSafe_();
  const today = hukumanToday_();
  const records = readHukumanRecords_();
  const summary = hukumanStudentSummary_(records, student.student_id, today);
  const own = records.filter((r) => normalizeText_(r.student_id) === normalizeText_(student.student_id))
    .sort((a, b) => b.tarikh.localeCompare(a.tarikh));
  const slotHariIni = own.find((r) => r.tarikh === today && r.status !== HUKUMAN_STATUS.cancelled &&
    r.jenis !== HUKUMAN_JENIS.sekat) || null;
  return Object.assign(summary, {
    today: today,
    masa_kini: hukumanNowHm_(),
    waktu: { lapor_mula: HUKUMAN_LAPOR_MULA, lapor_tamat: HUKUMAN_LAPOR_TAMAT, habis_tamat: HUKUMAN_HABIS_TAMAT },
    jumlah_reban: HUKUMAN_JUMLAH_REBAN,
    radius_m: HUKUMAN_BIOSEKURITI_RADIUS_M,
    radius_kawasan_m: HUKUMAN_KAWASAN_RADIUS_M,
    slot_hari_ini: slotHariIni,
    sejarah: own.slice(0, 60)
  });
}

function saveHukumanSelfie_(image, student, stage) {
  const folderId = PropertiesService.getScriptProperties().getProperty("SELFIE_FOLDER_ID");
  if (!folderId) throw new Error("Folder bukti selfie belum disediakan. Hubungi pentadbir.");
  let folder;
  try {
    folder = DriveApp.getFolderById(folderId);
    folder.getName();
  } catch (error) {
    throw new Error("Folder bukti selfie tidak dapat diakses. Hubungi pentadbir.");
  }
  const fileName = "SLOT_" + stage + "_" + sanitizeFilenamePart_(student.student_id) + "_" +
    Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyyMMdd-HHmmss") + ".jpg";
  const sourceBlob = Utilities.newBlob(image.bytes, image.mimeType, fileName);
  const jpegBlob = image.mimeType === "image/jpeg" ? sourceBlob : sourceBlob.getAs(MimeType.JPEG).setName(fileName);
  const file = folder.createFile(jpegBlob);
  return { file: file, blob: jpegBlob };
}

function sendHukumanTelegram_(blob, title, record, extraLines) {
  const lines = [
    title,
    "",
    "Nama: " + safeTelegramCaptionValue_(record.nama),
    "Kelas: " + safeTelegramCaptionValue_(record.kelas),
    "Tarikh slot: " + safeTelegramCaptionValue_(formatSekatanDate_(record.tarikh))
  ].concat(extraLines || []);
  const caption = lines.join("\n");
  try {
    const result = blob ? sendTelegramPhoto_(blob, caption) : { ok: sendTelegramMessage_(caption) };
    return Boolean(result && result.ok);
  } catch (error) {
    return false;
  }
}

// Pelajar: LAPOR / BERTUGAS / HABIS (habis kerja). Syarat lokasi & reban ikut tugas slot.
function hukumanStudentAction(payload) {
  const student = requireLiLuarStudent_(payload);
  const stage = String(payload && payload.tahap || "").trim().toUpperCase();
  if (["LAPOR", "BERTUGAS", "HABIS"].indexOf(stage) === -1) throw new Error("Tindakan tidak sah.");
  const image = decodeLiLuarSelfie_(payload);
  const gps = readLiLuarGps_(payload);
  const lokasi = gps.lat.toFixed(6) + "," + gps.lng.toFixed(6);
  const jarak = liLuarDistanceM_(gps, HUKUMAN_BIOSEKURITI_POINT);
  const gpsInfo = "±" + gps.accuracy + " m, " + jarak + " m dari Biosekuriti";
  const hm = hukumanNowHm_();
  const today = hukumanToday_();
  let reban = "";
  if (stage === "LAPOR") {
    if (hm < HUKUMAN_LAPOR_MULA || hm >= HUKUMAN_LAPOR_TAMAT) {
      throw new Error("Lapor diri hanya dibuka " + HUKUMAN_LAPOR_MULA + " hingga " + HUKUMAN_LAPOR_TAMAT + ".");
    }
  } else if (hm >= HUKUMAN_HABIS_TAMAT) {
    throw new Error("Waktu hukuman slot hari ini sudah tamat (" + HUKUMAN_HABIS_TAMAT + ").");
  }
  return withScriptLock_(function () {
    const records = readHukumanRecords_();
    const slot = records.find((r) => normalizeText_(r.student_id) === normalizeText_(student.student_id) &&
      r.tarikh === today && r.status !== HUKUMAN_STATUS.cancelled && r.jenis !== HUKUMAN_JENIS.sekat);
    if (!slot) throw new Error("Tiada hukuman slot untuk anda hari ini.");
    const need = { LAPOR: HUKUMAN_STATUS.scheduled, BERTUGAS: HUKUMAN_STATUS.reported, HABIS: HUKUMAN_STATUS.working }[stage];
    if (slot.status !== need) {
      const msg = {
        LAPOR: "Anda sudah lapor diri untuk slot hari ini.",
        BERTUGAS: slot.status === HUKUMAN_STATUS.scheduled ? "Sila lapor diri dahulu." : "Gambar bertugas sudah dihantar.",
        HABIS: slot.status === HUKUMAN_STATUS.done ? "Slot hari ini sudah selesai." : "Sila hantar gambar bertugas dahulu."
      }[stage];
      throw new Error(slot.status === HUKUMAN_STATUS.absent ? "Slot hari ini telah ditanda TIDAK HADIR." : msg);
    }
    if (stage === "LAPOR") {
      const had = slot.tugas_reban ? HUKUMAN_BIOSEKURITI_RADIUS_M : HUKUMAN_KAWASAN_RADIUS_M;
      if (jarak > had) {
        throw new Error("Anda berada kira-kira " + jarak + " m dari Unit Biosekuriti. " + (slot.tugas_reban
          ? "Lapor diri hanya dibenarkan dalam " + had + " m."
          : "Lapor diri hanya dibenarkan di dalam kawasan ITU."));
      }
    }
    if (stage === "BERTUGAS" && slot.tugas_reban) {
      const n = Number(payload.reban);
      if (!isFinite(n) || n < 1 || n > HUKUMAN_JUMLAH_REBAN || Math.floor(n) !== n) {
        throw new Error("Sila pilih nombor reban (1-" + HUKUMAN_JUMLAH_REBAN + ").");
      }
      reban = String(n);
    }
    const found = findHukumanRow_(slot.slot_id);
    if (!found) throw new Error("Rekod slot tidak dijumpai.");
    const saved = saveHukumanSelfie_(image, student, stage);
    const timestamp = now_();
    const updates = { updated_at: timestamp };
    let title = "";
    if (stage === "LAPOR") {
      Object.assign(updates, { status: HUKUMAN_STATUS.reported, masa_lapor: timestamp, selfie_lapor_id: saved.file.getId(),
        lokasi_lapor: lokasi, gps_lapor: gpsInfo });
      title = slot.tugas_reban ? "🛡️ eSLOT — LAPOR DIRI DI UNIT BIOSEKURITI" : "🛡️ eSLOT — LAPOR DIRI";
    } else if (stage === "BERTUGAS") {
      Object.assign(updates, { status: HUKUMAN_STATUS.working, reban: reban, masa_bertugas: timestamp,
        selfie_bertugas_id: saved.file.getId(), lokasi_bertugas: lokasi, gps_bertugas: gpsInfo });
      title = slot.tugas_reban ? "🐔 eSLOT — BERTUGAS DI REBAN " + reban : "🧹 eSLOT — SEDANG BERTUGAS";
    } else {
      Object.assign(updates, { status: HUKUMAN_STATUS.done, masa_habis: timestamp, selfie_habis_id: saved.file.getId(),
        lokasi_habis: lokasi, gps_habis: gpsInfo });
      title = "✅ eSLOT — HABIS KERJA (SLOT SELESAI)" + (slot.reban ? " — REBAN " + slot.reban : "");
    }
    updateRowByHeaders_(found.sheet, found.rowNumber, updates);
    appendAuditLog("HUKUMAN_SLOT_" + stage, "", "Student", student.nama || "",
      JSON.stringify({ slot_id: slot.slot_id, reban: reban, lokasi: lokasi, gps: gpsInfo }), "HUKUMAN_SLOT", slot.slot_id);
    const telegramOk = sendHukumanTelegram_(saved.blob, title, slot, [
      "Tugas: " + safeTelegramCaptionValue_(slot.tugas),
      "Masa: " + safeTelegramCaptionValue_(formatTelegramDateTime_(timestamp)),
      "📍 Lokasi: https://maps.google.com/?q=" + lokasi + " (" + gpsInfo + ")"
    ]);
    return { ok: true, tahap: stage, masa: timestamp, telegram_ok: telegramOk, slot: hukumanRecord_(findHukumanRow_(slot.slot_id).row) };
  }, "Permintaan sedang diproses. Sila cuba sebentar lagi.");
}

// Staf: dashboard pemantauan.
function getHukumanDashboard(payload) {
  const staff = validateHukumanStaff_(payload);
  hukumanAutoProsesSafe_();
  const today = hukumanToday_();
  const records = readHukumanRecords_();
  const students = getRowsAsObjects_(getSheet_(SHEETS.students)).filter((row) => isActive_(row.status));
  const pelajar = students.map((row) => {
    const summary = hukumanStudentSummary_(records, row.student_id, today);
    return {
      student_id: hukumanText_(row.student_id),
      nama: hukumanText_(row.nama),
      kelas: hukumanText_(row.kelas),
      jumlah: summary.jumlah,
      selesai: summary.selesai,
      tidak_hadir: summary.tidak_hadir,
      tidak_lengkap: summary.tidak_lengkap,
      baki: summary.baki,
      sekat_akan_datang: summary.sekat_akan_datang,
      sedang_hukuman: summary.sedang_hukuman
    };
  }).sort((a, b) => a.kelas.localeCompare(b.kelas) || a.nama.localeCompare(b.nama));
  const slots = records.slice().sort((a, b) => b.tarikh.localeCompare(a.tarikh) || a.nama.localeCompare(b.nama)).slice(0, 1500);
  return {
    generated_at: now_(),
    today: today,
    masa_kini: hukumanNowHm_(),
    hujung_minggu: hukumanCurrentWeekend_(today),
    julat_papar: hukumanPaparRange_(today),
    waktu: { lapor_mula: HUKUMAN_LAPOR_MULA, lapor_tamat: HUKUMAN_LAPOR_TAMAT, habis_tamat: HUKUMAN_HABIS_TAMAT },
    staf: { role: staff.role, name: staff.name, boleh_tetapkan: staff.canAssign },
    slots: slots,
    pelajar: pelajar
  };
}

// HEP/Admin: tetapkan slot (ramai pelatih x beberapa tarikh). jenis_tarikh { tarikh: BERTUGAS | SEKAT_OUTING };
// tanpa_sekat / tanpa_bertugas [student_id] = pelatih yang tidak dikenakan tarikh jenis tersebut.
function createHukumanSlot(payload) {
  const staff = requireHukumanAssigner_(payload);
  let ids = payload && payload.student_ids;
  if (typeof ids === "string") {
    try { ids = JSON.parse(ids); } catch (e) { ids = ids.split(","); }
  }
  ids = (Array.isArray(ids) ? ids : []).map((id) => String(id || "").trim()).filter(Boolean);
  ids = ids.filter((id, index) => ids.indexOf(id) === index);
  if (!ids.length) throw new Error("Pilih sekurang-kurangnya seorang pelatih.");
  if (ids.length > HUKUMAN_MAX_BATCH) throw new Error("Maksimum " + HUKUMAN_MAX_BATCH + " pelatih sekali gus.");
  let dates = payload && payload.tarikh;
  if (typeof dates === "string") dates = dates.split(",");
  dates = (Array.isArray(dates) ? dates : []).map(normalizeDateKey_).filter(Boolean);
  dates = dates.filter((d, index) => dates.indexOf(d) === index).sort();
  if (!dates.length) throw new Error("Pilih sekurang-kurangnya satu tarikh.");
  if (dates.length > HUKUMAN_MAX_DATES) throw new Error("Maksimum " + HUKUMAN_MAX_DATES + " tarikh sekali gus.");
  const today = hukumanToday_();
  dates.forEach((d) => {
    if (d < today) throw new Error("Tarikh " + formatSekatanDate_(d) + " sudah berlalu.");
  });
  const jenisInput = payload && payload.jenis_tarikh && typeof payload.jenis_tarikh === "object" ? payload.jenis_tarikh : {};
  const jenisTarikh = {};
  Object.keys(jenisInput).forEach((k) => { const d = normalizeDateKey_(k); if (d) jenisTarikh[d] = hukumanJenis_(jenisInput[k]); });
  const jenisOf = (d) => jenisTarikh[d] || HUKUMAN_JENIS.bertugas;
  let tanpaSekat = payload && payload.tanpa_sekat;
  if (typeof tanpaSekat === "string") { try { tanpaSekat = JSON.parse(tanpaSekat); } catch (e) { tanpaSekat = tanpaSekat.split(","); } }
  tanpaSekat = (Array.isArray(tanpaSekat) ? tanpaSekat : []).map((id) => normalizeText_(id));
  let tanpaBertugas = payload && payload.tanpa_bertugas;
  if (typeof tanpaBertugas === "string") { try { tanpaBertugas = JSON.parse(tanpaBertugas); } catch (e) { tanpaBertugas = tanpaBertugas.split(","); } }
  tanpaBertugas = (Array.isArray(tanpaBertugas) ? tanpaBertugas : []).map((id) => normalizeText_(id));
  const sebab = String(payload.sebab || "").trim().slice(0, 300);
  if (sebab.length < 3) throw new Error("Sebab hukuman wajib diisi.");
  // Tugas utama untuk semua; tugas_pelatih { student_id: tugas } mengatasi untuk pelatih tertentu.
  const tugasUtama = hukumanTugas_(payload.tugas);
  const tugasPelatih = {};
  const pilihan = payload.tugas_pelatih && typeof payload.tugas_pelatih === "object" ? payload.tugas_pelatih : {};
  Object.keys(pilihan).forEach((id) => {
    if (hukumanText_(pilihan[id])) tugasPelatih["id:" + normalizeText_(id)] = hukumanTugas_(pilihan[id]);
  });

  const result = withScriptLock_(function () {
    const sheet = getHukumanSheet_();
    const records = getRowsAsObjects_(sheet).map(hukumanRecord_);
    const studentRows = getRowsAsObjects_(getSheet_(SHEETS.students));
    const timestamp = now_();
    const kumpulanId = "HSK-" + Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyyMMddHHmmss");
    const created = [];
    const skipped = [];
    ids.forEach((id) => {
      const student = studentRows.find((row) => normalizeText_(row.student_id) === normalizeText_(id));
      if (!student || !isActive_(student.status)) {
        skipped.push({ student_id: id, sebab: "Pelatih tidak dijumpai / tidak aktif" });
        return;
      }
      dates.forEach((d) => {
        const jenis = jenisOf(d);
        if (jenis === HUKUMAN_JENIS.sekat && tanpaSekat.indexOf(normalizeText_(id)) !== -1) return;
        if (jenis === HUKUMAN_JENIS.bertugas && tanpaBertugas.indexOf(normalizeText_(id)) !== -1) return;
        const dup = records.some((r) => normalizeText_(r.student_id) === normalizeText_(id) && r.tarikh === d &&
          r.status !== HUKUMAN_STATUS.cancelled);
        if (dup) {
          skipped.push({ student_id: id, nama: hukumanText_(student.nama), tarikh: d, sebab: "Sudah ada slot pada tarikh ini" });
          return;
        }
        const record = {
          slot_id: hukumanSlotId_(id, d),
          kumpulan_id: kumpulanId,
          student_id: hukumanText_(student.student_id),
          no_matrik: hukumanText_(student.no_matrik),
          nama: hukumanText_(student.nama),
          kelas: hukumanText_(student.kelas),
          tarikh: d,
          sebab: sebab,
          tugas: jenis === HUKUMAN_JENIS.sekat ? "-" : (tugasPelatih["id:" + normalizeText_(id)] || tugasUtama),
          jenis: jenis,
          status: HUKUMAN_STATUS.scheduled,
          dikenakan_oleh: staff.role + ": " + staff.name,
          masa_dikenakan: timestamp,
          updated_at: timestamp
        };
        appendObjectRow_(sheet, HUKUMAN_HEADERS, record);
        records.push(hukumanRecord_(record));
        created.push(hukumanRecord_(record));
      });
    });
    appendAuditLog("HUKUMAN_SLOT_TETAP", "", staff.role, staff.name,
      JSON.stringify({ kumpulan_id: kumpulanId, pelatih: ids.length, tarikh: dates, jenis_tarikh: jenisTarikh, tanpa_sekat: tanpaSekat, tanpa_bertugas: tanpaBertugas, dicipta: created.length }),
      "HUKUMAN_SLOT", kumpulanId);
    return { ok: true, kumpulan_id: kumpulanId, created: created, skipped: skipped };
  }, "Permintaan sedang diproses. Sila cuba sebentar lagi.");

  if (result.created.length) {
    // Satu baris setiap pelatih: "Nama (kelas) — tugas + sekat outing".
    const names = [];
    const byStu = {};
    result.created.forEach((r) => {
      const k = normalizeText_(r.student_id);
      if (!byStu[k]) { byStu[k] = { nama: r.nama + " (" + r.kelas + ")", parts: [] }; names.push(k); }
      const part = r.jenis === HUKUMAN_JENIS.sekat ? "sekat outing" : r.tugas;
      if (byStu[k].parts.indexOf(part) === -1) byStu[k].parts.push(part);
    });
    names.forEach((k, i) => { names[i] = byStu[k].nama + " — " + byStu[k].parts.join(" + "); });
    const tBertugas = dates.filter((d) => jenisOf(d) !== HUKUMAN_JENIS.sekat);
    const tSekat = dates.filter((d) => jenisOf(d) === HUKUMAN_JENIS.sekat);
    try {
      sendTelegramMessage_(["📋 eSLOT — HUKUMAN SLOT DITETAPKAN", ""]
        .concat(tBertugas.length ? ["Slot bertugas: " + tBertugas.map(formatSekatanDate_).join(", ")] : [])
        .concat(tSekat.length ? ["Sekat outing: " + tSekat.map(formatSekatanDate_).join(", ")] : [])
        .concat([
        "Oleh: " + safeTelegramCaptionValue_(staff.role + " " + staff.name), ""])
        .concat(names.map((n, i) => (i + 1) + ". " + safeTelegramCaptionValue_(n))).join("\n"));
    } catch (error) { /* best-effort */ }
  }
  return result;
}

// Staf: tindakan manual atas satu slot (tidak wajib).
// SELESAI, TIDAK_HADIR (+ slot ganti auto), BATAL, GANTI, TUKAR_TUGAS — HEP/Admin sahaja.
function updateHukumanSlot(payload) {
  const staff = requireHukumanAssigner_(payload); // Warden pantau sahaja
  const slotId = String(payload && payload.slot_id || "").trim();
  const tindakan = String(payload && payload.tindakan || "").trim().toUpperCase();
  const catatan = String(payload && payload.catatan || "").trim().slice(0, 300);
  if (!slotId) throw new Error("slot_id diperlukan.");
  const today = hukumanToday_();
  return withScriptLock_(function () {
    const found = findHukumanRow_(slotId);
    if (!found) throw new Error("Slot tidak dijumpai.");
    const r = found.record;
    const timestamp = now_();
    const by = staff.role + ": " + staff.name;
    const updates = { updated_at: timestamp };
    if (catatan) updates.catatan = catatan;
    let ganti = null;
    const sheet = found.sheet;
    const allRecords = () => getRowsAsObjects_(sheet).map((row) => Object.assign(hukumanRecord_(row), { no_matrik: hukumanText_(row.no_matrik) }));
    if (r.jenis === HUKUMAN_JENIS.sekat && tindakan !== "BATAL") {
      throw new Error("Rekod sekat outing hanya boleh dibatalkan.");
    }
    if (tindakan === "SELESAI") {
      if (r.tarikh > today) throw new Error("Slot belum bermula.");
      if ([HUKUMAN_STATUS.scheduled, HUKUMAN_STATUS.reported, HUKUMAN_STATUS.working, HUKUMAN_STATUS.incomplete, HUKUMAN_STATUS.absent].indexOf(r.status) === -1) {
        throw new Error("Slot ini tidak boleh ditanda selesai (status " + r.status + ").");
      }
      updates.status = HUKUMAN_STATUS.done;
      updates.diselesaikan_oleh = by;
      updates.masa_diselesaikan = timestamp;
      updates.catatan = catatan || "Ditanda selesai oleh staf";
    } else if (tindakan === "TIDAK_HADIR") {
      if (r.tarikh > today) throw new Error("Slot belum bermula.");
      if ([HUKUMAN_STATUS.scheduled, HUKUMAN_STATUS.reported, HUKUMAN_STATUS.working, HUKUMAN_STATUS.incomplete].indexOf(r.status) === -1) {
        throw new Error("Slot ini tidak boleh ditanda tidak hadir (status " + r.status + ").");
      }
      updates.status = HUKUMAN_STATUS.absent;
      updates.diselesaikan_oleh = by;
      updates.masa_diselesaikan = timestamp;
      if (!r.slot_ganti_id) {
        ganti = hukumanCreateGanti_(sheet, allRecords(), Object.assign({}, r, { no_matrik: hukumanText_(found.row.no_matrik) }), by, timestamp, today);
        if (ganti) updates.slot_ganti_id = ganti.slot_id;
      }
    } else if (tindakan === "GANTI") {
      if (!staff.canAssign) throw new Error("Hanya HEP atau Admin boleh menambah slot ganti.");
      if (r.slot_ganti_id) throw new Error("Slot ganti sudah ditambah.");
      if ([HUKUMAN_STATUS.incomplete, HUKUMAN_STATUS.absent].indexOf(r.status) === -1) {
        throw new Error("Slot ganti hanya untuk slot Tidak Hadir / Tidak Lengkap.");
      }
      ganti = hukumanCreateGanti_(sheet, allRecords(), Object.assign({}, r, { no_matrik: hukumanText_(found.row.no_matrik) }), by, timestamp, today);
      if (!ganti) throw new Error("Tiada tarikh kosong untuk slot ganti.");
      updates.slot_ganti_id = ganti.slot_id;
    } else if (tindakan === "BATAL") {
      if (!staff.canAssign) throw new Error("Hanya HEP atau Admin boleh membatalkan slot.");
      if (r.status === HUKUMAN_STATUS.cancelled) throw new Error("Slot sudah dibatalkan.");
      if (r.status === HUKUMAN_STATUS.done) throw new Error("Slot yang selesai tidak boleh dibatalkan.");
      updates.status = HUKUMAN_STATUS.cancelled;
      updates.diselesaikan_oleh = by;
      updates.masa_diselesaikan = timestamp;
      updates.catatan = catatan || "Dibatalkan";
    } else if (tindakan === "TUKAR_TUGAS") {
      if ([HUKUMAN_STATUS.scheduled, HUKUMAN_STATUS.reported].indexOf(r.status) === -1) {
        throw new Error("Tugas hanya boleh ditukar sebelum pelatih mula bertugas.");
      }
      if (!hukumanText_(payload.tugas)) throw new Error("Sila nyatakan tugas.");
      updates.tugas = hukumanTugas_(payload.tugas);
    } else {
      throw new Error("Tindakan tidak sah.");
    }
    updateRowByHeaders_(sheet, found.rowNumber, updates);
    appendAuditLog("HUKUMAN_SLOT_" + tindakan, "", staff.role, staff.name,
      JSON.stringify({ slot_id: slotId, student_id: r.student_id, tarikh: r.tarikh, catatan: catatan, ganti: ganti ? ganti.slot_id : "",
        tugas_asal: updates.tugas ? r.tugas : undefined, tugas: updates.tugas }),
      "HUKUMAN_SLOT", slotId);
    if (tindakan === "TUKAR_TUGAS") {
      sendHukumanTelegram_(null, "🔄 eSLOT — TUGAS HUKUMAN SLOT DITUKAR", r,
        ["Tugas baharu: " + safeTelegramCaptionValue_(updates.tugas), "Oleh: " + safeTelegramCaptionValue_(by)]);
    }
    if (tindakan === "TIDAK_HADIR") {
      sendHukumanTelegram_(null, "❌ eSLOT — TIDAK HADIR HUKUMAN SLOT", r,
        ["Oleh: " + safeTelegramCaptionValue_(by)].concat(ganti ? ["Slot ganti: " + formatSekatanDate_(ganti.tarikh)] : []));
    }
    return { ok: true, slot: hukumanRecord_(findHukumanRow_(slotId).row), ganti: ganti };
  }, "Permintaan sedang diproses. Sila cuba sebentar lagi.");
}

// Pengumuman eSlot — hanya untuk pengguna yang log masuk (pelajar atau staf).
// Senarai pelatih hukuman slot hujung minggu semasa/akan datang: nama, kelas, tarikh, status, tugas, reban.
function getHukumanPengumuman(payload) {
  if (normalizeText_(payload && payload.role) === "student") requireLiLuarStudent_(payload);
  else validateHukumanStaff_(payload);
  hukumanAutoProsesSafe_();
  const today = hukumanToday_();
  const weekend = hukumanPaparRange_(today);
  const list = readHukumanRecords_()
    .filter((r) => weekend.indexOf(r.tarikh) !== -1 && r.status !== HUKUMAN_STATUS.cancelled)
    .sort((a, b) => a.tarikh.localeCompare(b.tarikh) || a.kelas.localeCompare(b.kelas) || a.nama.localeCompare(b.nama))
    .map(hukumanPublicRecord_);
  return { today: today, hujung_minggu: [weekend[0], weekend[weekend.length - 1]], julat_papar: weekend,
    waktu: { lapor_mula: HUKUMAN_LAPOR_MULA, lapor_tamat: HUKUMAN_LAPOR_TAMAT, habis_tamat: HUKUMAN_HABIS_TAMAT },
    senarai: list };
}

// Awam (doGet): teks bergerak di skrin depan eSlot — nama & kelas pelatih yang dihukum hari ini hingga 6 hari ke depan.
function getHukumanTicker() {
  const today = hukumanToday_();
  const weekend = hukumanPaparRange_(today);
  let records = [];
  try { records = readHukumanRecords_(); } catch (error) { records = []; }
  const seen = {};
  const senarai = records
    .filter((r) => weekend.indexOf(r.tarikh) !== -1 && r.status !== HUKUMAN_STATUS.cancelled)
    .sort((a, b) => a.tarikh.localeCompare(b.tarikh) || a.kelas.localeCompare(b.kelas) || a.nama.localeCompare(b.nama))
    .filter((r) => {
      const key = r.tarikh + "|" + normalizeText_(r.student_id);
      if (seen[key]) return false;
      seen[key] = true;
      return true;
    })
    .map((r) => ({ nama: r.nama, kelas: r.kelas, tarikh: r.tarikh, jenis: r.jenis }));
  return { today: today, hujung_minggu: [weekend[0], weekend[weekend.length - 1]], julat_papar: weekend, senarai: senarai };
}
