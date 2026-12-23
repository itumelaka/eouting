const APP_VERSION = "3.0.2";
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzPkL1HvQG0XnEyjwfXdtZ05luKIsrkKKjmvO9miH5TLS3NwWywxRIYNZqnPBNkH7LGDg/exec";
// Staging only: set an approved HTTPS Worker /api/gas URL for localhost testing.
// Production always retains GAS_WEB_APP_URL; Worker URL is used only for localhost staging.
const WORKER_API_BASE_URL = "https://eouting-api-proxy-staging.itumelaka.workers.dev/api/gas";
const D1_API_BASE_URL = "https://eouting-api-proxy-staging.itumelaka.workers.dev/api/d1";
const D1_GET_ENDPOINTS = {
  getCurrentHostelSummary: "getCurrentHostelSummary",
  getTodayRecords: "getTodayRecords",
  getWardens: "wardens",
  getGuards: "guards",
  getStudentLoginDirectory: "studentLoginDirectory",
  getOutingTypes: "outingTypes"
};

const D1_POST_ENDPOINTS = {
  loginStudent: "loginStudent",
  loginWarden: "loginWarden",
  getGuardianContact: "getGuardianContact",
  loginGuard: "loginGuard",
  loginAdmin: "loginAdmin",
  getNoGuardDepartureConfig: "getNoGuardDepartureConfig",
  updateNoGuardDepartureConfig: "updateNoGuardDepartureConfig",
  getAdminOutingTypes: "getAdminOutingTypes",
  createOutingType: "createOutingType",
  updateOutingType: "updateOutingType",
  toggleOutingType: "toggleOutingType",
  getAdminMonitoring: "getAdminMonitoring",
  getAdminIndividualStats: "getAdminIndividualStats",
  searchAdminMasterRecords: "searchAdminMasterRecords",
  getAnnouncementBannerAdmin: "getAnnouncementBannerAdmin",
  updateAnnouncementBanner: "updateAnnouncementBanner",
  getAnnouncementBanner: "getAnnouncementBanner",
  getOutingConfigReadiness: "getOutingConfigReadiness",
  getAdminStaff: "getAdminStaff",
  createStaff: "createStaff",
  updateStaff: "updateStaff",
  toggleStaffStatus: "toggleStaffStatus",
  createStudent: "createStudent",
  updateStudent: "updateStudent",
  toggleStudentStatus: "toggleStudentStatus",
  getAdminStudents: "getAdminStudents",
  getStudentGroupConfigReadiness: "getStudentGroupConfigReadiness",
  getAdminStudentGroups: "getAdminStudentGroups",
  createStudentGroup: "createStudentGroup",
  updateStudentGroup: "updateStudentGroup",
  toggleStudentGroupStatus: "toggleStudentGroupStatus",
  getAdminLiInstitutions: "getAdminLiInstitutions",
  createLiInstitution: "createLiInstitution",
  updateLiInstitution: "updateLiInstitution",
  toggleLiInstitutionStatus: "toggleLiInstitutionStatus",
  getTodayRecords: "getTodayRecords",
  getCurrentHostelRoster: "getCurrentHostelRoster",
  getStudentAnnualSummary: "getStudentAnnualSummary",
  confirmOut: "confirmOut",
  confirmIn: "confirmIn",
  submitRequest: "submitRequest",
  submitReturnSelfie: "submitReturnSelfie",
  getStudentProfilePhotos: "getStudentProfilePhotos",
  submitStudentProfilePhoto: "submitStudentProfilePhoto",
  removeStudentProfilePhoto: "removeStudentProfilePhoto",
  requestDepartureConfirmation: "requestDepartureConfirmation",
  confirmWardenRemoteCheckout: "confirmWardenRemoteCheckout",
  approveRequest: "approveRequest",
  rejectRequest: "rejectRequest",
  cancelStudentRequest: "cancelStudentRequest",
  updateRideHailingPlate: "updateRideHailingPlate"
};

const BETA_API_OVERRIDE_SESSION_KEY_V200 = "eouting_beta_api_override_v200";

function isLocalBetaApiHostV200(hostname) {
  const normalizedHostname = String(hostname || "").trim().toLowerCase();
  return normalizedHostname === "localhost" || normalizedHostname === "127.0.0.1";
}

function normalizeBetaApiOverrideV200(value) {
  const rawValue = String(value || "").trim();
  if (!rawValue) return "";

  try {
    const url = new URL(rawValue);
    const isAllowed = url.protocol === "https:" &&
      url.hostname === "script.google.com" &&
      !url.port &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash &&
      /^\/macros\/s\/[^/]+\/exec$/.test(url.pathname);
    return isAllowed ? `${url.origin}${url.pathname}` : "";
  } catch (error) {
    return "";
  }
}

function resolveGasWebAppUrlV200(locationLike, storage, workerApiBase = "") {
  const currentLocation = locationLike || {};
  const isLocalhost = isLocalBetaApiHostV200(currentLocation.hostname);
  const productionResult = { url: GAS_WEB_APP_URL, isBeta: false };

  if (!isLocalhost) {
    try {
      storage.removeItem(BETA_API_OVERRIDE_SESSION_KEY_V200);
    } catch (error) {
      // Storage may be unavailable; production endpoint remains authoritative.
    }
    return productionResult;
  }

  if (workerApiBase) {
    try {
      const workerUrl = new URL(workerApiBase);
      if (workerUrl.protocol === "https:" && !workerUrl.port && !workerUrl.username &&
          !workerUrl.password && !workerUrl.search && !workerUrl.hash && workerUrl.pathname === "/api/gas") {
        return { url: workerUrl.href, isBeta: true };
      }
    } catch (error) {
      // Invalid staging configuration falls back to the established resolver.
    }
  }

  let queryValue = null;
  try {
    queryValue = new URLSearchParams(currentLocation.search || "").get("api");
  } catch (error) {
    queryValue = null;
  }

  if (queryValue !== null) {
    const normalizedQueryUrl = normalizeBetaApiOverrideV200(queryValue);
    try {
      if (normalizedQueryUrl) {
        storage.setItem(BETA_API_OVERRIDE_SESSION_KEY_V200, normalizedQueryUrl);
      } else {
        storage.removeItem(BETA_API_OVERRIDE_SESSION_KEY_V200);
      }
    } catch (error) {
      return productionResult;
    }
  }

  let storedValue = "";
  try {
    storedValue = storage.getItem(BETA_API_OVERRIDE_SESSION_KEY_V200) || "";
  } catch (error) {
    return productionResult;
  }

  const normalizedStoredUrl = normalizeBetaApiOverrideV200(storedValue);
  if (!normalizedStoredUrl) {
    try {
      storage.removeItem(BETA_API_OVERRIDE_SESSION_KEY_V200);
    } catch (error) {
      // Invalid/unavailable storage must never prevent the production fallback.
    }
    return productionResult;
  }

  return { url: normalizedStoredUrl, isBeta: true };
}

function getSafeWindowStorageV250(storageName) {
  try {
    const storage = window[storageName];
    if (storage && typeof storage.getItem === "function") return storage;
  } catch (error) {
    // Sandboxed or privacy-restricted browsers may deny storage access.
  }
  return {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
  };
}

const SAFE_SESSION_STORAGE_V250 = getSafeWindowStorageV250("sessionStorage");
const USE_D1_STAGING_V300 = isLocalBetaApiHostV200(window.location.hostname);
const ACTIVE_API_ENDPOINT_V200 =
  resolveGasWebAppUrlV200(window.location, SAFE_SESSION_STORAGE_V250, WORKER_API_BASE_URL);

function getGasWebAppUrlV200() {
  return ACTIVE_API_ENDPOINT_V200.url;
}

const ALLOW_MOCK_MODE = new URLSearchParams(window.location.search).get("mock") === "1";
const MOCK_ADMIN_QA = ALLOW_MOCK_MODE
  ? Object.freeze({ admin_id: "ADMIN-MOCK", nama_admin: "Admin Mock QA", pin: "2468" })
  : null;
const MOCK_ADMIN_ACTIONS_V200 = new Set([
  "loginAdmin",
  "getAdminOutingTypes",
  "getOutingConfigReadiness",
  "createOutingType",
  "updateOutingType",
  "toggleOutingType",
  "getAdminStudentMovementTrace",
  "getAdminIndividualStats",
  "getAdminMonitoring",
  "searchAdminMasterRecords",
  "getAdminStaff",
  "createStaff",
  "updateStaff",
  "toggleStaffStatus",
  "getAdminStudents",
  "getAdminStudentGroups",
  "createStudentGroup",
  "updateStudentGroup",
  "toggleStudentGroupStatus",
  "getAdminLiInstitutions",
  "createLiInstitution",
  "updateLiInstitution",
  "toggleLiInstitutionStatus",
  "getStudentGroupConfigReadiness",
  "setStudentGroupConfigEnabled",
  "runStudentInstitutionMigration",
  "createStudent",
  "updateStudent",
  "toggleStudentStatus",
  "getStudentProfilePhotos",
  "removeStudentProfilePhoto",
  "getAnnouncementBannerAdmin",
  "updateAnnouncementBanner",
  "getAnnouncementBanner",
  "getNoGuardDepartureConfig",
  "updateNoGuardDepartureConfig"
]);
const LIVE_API_UNSTABLE_MESSAGE = "Sambungan live tidak stabil. Sila cuba lagi.";
const LIVE_GET_TIMEOUT_MS_V19 = 22000;
const LIVE_GET_MAX_ATTEMPTS_V19 = 2;
const LIVE_GET_RETRY_MIN_DELAY_MS_V19 = 500;
const LIVE_GET_RETRY_MAX_DELAY_MS_V19 = 1200;
const inFlightApiGetsV19 = new Map();
const READ_ONLY_POST_ACTIONS_PERF01 = new Set([
  "getTodayRecords",
  "getCurrentHostelRoster",
  "getStudentAnnualSummary",
  "getAnnouncementBanner",
  "getAnnouncementBannerAdmin",
  "getNoGuardDepartureConfig",
  "getOutingConfigReadiness",
  "getStudentGroupConfigReadiness"
]);
const inFlightApiPostsPerf01 = new Map();

let students = [
  { id: "S001", no_matrik: "M001", name: "Ahmad Hakimi", className: "A2", gender: "Lelaki", status: "Aktif" },
  { id: "S002", no_matrik: "M002", name: "Nur Aisyah", className: "A2", gender: "Perempuan", status: "Aktif" },
  { id: "S003", no_matrik: "M003", name: "Muhammad Amir", className: "A3", gender: "Lelaki", status: "Aktif" }
];

let wardens = [
  "Abang Wal Haffalrais Bin Abang Sabaki",
  "Siti Aishah Binti Ismail",
  "Sheikh Bukhori Bin Sheikh Ghadzi"
];

let guards = [
  "Pos Guard Utama",
  "Guard Bertugas 2"
];

const STATUS = {
  pending: "Menunggu Kelulusan",
  approved: "Diluluskan Warden",
  rejected: "Ditolak Warden",
  out: "Sedang Keluar",
  returned: "Sudah Pulang",
  studentCancelled: "Dibatalkan oleh Pelajar",
  adminClosed: "Ditutup Admin"
};

const REQUEST_TYPE = {
  normal: "OUTING_BIASA",
  weekend: "OUTING_HUJUNG_MINGGU",
  emergency: "KECEMASAN",
  overnight: "PULANG_BERMALAM",
  semester: "CUTI_SEMESTER"
};

const REQUEST_TYPE_LABEL = {
  OUTING_BIASA: "Outing Biasa",
  OUTING_HUJUNG_MINGGU: "Outing Sabtu / Ahad",
  KECEMASAN: "Kecemasan",
  PULANG_BERMALAM: "Pulang Bermalam",
  CUTI_SEMESTER: "Cuti Semester"
};

const SESSION_STORAGE_KEY = "eouting_session_v1";
const ADMIN_SESSION_STORAGE_KEY = "eouting_admin_session_v1";
const ADMIN_SESSION_DURATION_MS = 12 * 60 * 60 * 1000;
const SESSION_DURATION_MS = {
  student: 24 * 60 * 60 * 1000,
  warden: 12 * 60 * 60 * 1000,
  guard: 12 * 60 * 60 * 1000
};

const BM_MONTHS = [
  "Januari",
  "Februari",
  "Mac",
  "April",
  "Mei",
  "Jun",
  "Julai",
  "Ogos",
  "September",
  "Oktober",
  "November",
  "Disember"
];

let outingRecords = [];
let nextRequestNumber = 1;
let currentSession = null;
let isLiveMode = false;
let dataModeMessage = "";
let studentRefreshIntervalId = null;
let studentUrgencyTransitionRefreshKey = "";
let studentLastUpdatedAt = null;
let studentCancellationRequestId = "";
let studentCancellationTrigger = null;
let studentCancellationSubmitting = false;
let wardenRefreshIntervalId = null;
let wardenLastUpdatedAt = null;
let isWardenLoading = false;
let wardenHasLoadedOnce = false;
let wardenMutationGenerationPerf01 = 0;
let wardenReconcileRequestedGenerationPerf01 = 0;
let wardenReconcileInFlightPerf01 = null;
let guardRefreshIntervalId = null;
let isGuardLoading = false;
let guardLastUpdatedAt = null;
let wardenDirectoryLoadPromisePerf01 = Promise.resolve();
let guardDirectoryLoadPromisePerf01 = Promise.resolve();
let guardSearchQueryV18 = "";
let monitoringRefreshIntervalId = null;
let monitorLastUpdatedAt = null;
let monitorIsLoading = false;
let monitorHasLoadedOnce = false;
let publicCurrentHostelSummaryV240 = null;
let staffCurrentHostelRosterV240 = null;
let toastTimerId = null;
let activeRefreshPage = "access";
let selectedStudentLoginClass = "A2";
let studentLoginClassInitialized = false;
let studentLoginDirectoryV240 = { mode: "legacy", groups: [] };
let wardenChecklistTypeFilter = "all";
let wardenChecklistRecords = [];
let adminRuntimeCredential = null;
let adminOutingTypes = [];
let operationalOutingTypesV220 = buildLegacyStudentOutingTypesV200();
let adminEditingTypeCode = "";
let adminStudentsV200 = [];
let adminEditingStudentIdV200 = "";
let adminStudentGroupsV240 = [];
let adminLiInstitutionsV240 = [];
let adminEditingStudentGroupCodeV240 = "";
let adminEditingLiInstitutionCodeV240 = "";
let activeAdminStudentSubtabV240 = "students";
let adminStudentConfigLoadedV240 = false;
let adminStudentMigrationDryRunV240 = null;
let mockStudentGroupConfigEnabledV240 = false;
let profilePhotoThumbnails = new Map();
let profilePhotoFullImages = new Map();
let profilePhotoThumbnailLoadedKeys = new Set();
let profilePhotoThumbnailPendingKeys = new Set();
let profilePhotoFullLoadedKeys = new Set();
let profilePhotoFullPendingRequests = new Map();
let profilePhotoCacheVersions = new Map();
let profilePhotoSessionGeneration = 0;
let studentProfileUploadInFlight = false;
let profilePhotoBatchWarningAt = 0;
let profilePhotoBatchWarningType = "";
let profilePhotoPreviewTrigger = null;
let profilePhotoPreviewBodyOverflow = "";
let profilePhotoSourceTrigger = null;
let activeAdminSectionV200 = "outing";
let adminMonitoringV210 = null;
let adminMonitoringFilterV210 = "all";
let adminMasterV210 = { page: 1, total_pages: 1, total: 0, records: [] };
let adminStaffV210 = [];
let adminEditingStaffV210 = null;
let studentOutingTypesV200 = buildLegacyStudentOutingTypesV200();
let studentOutingTypesLoadingV200 = false;
let studentOutingTypesUsingFallbackV200 = true;
let studentPreviousOutingTypeCodeV200 = "";
let studentRequestSubmissionInFlight = false;
let studentSubmitButtonContentState = null;
let studentAnnualSummary = null;
const rollingNumberValues = new Map();
const rollingNumberFrames = new Map();
let mockAdminOutingTypesV200 = ALLOW_MOCK_MODE ? buildMockAdminOutingTypesV200() : [];
let mockAdminStudentsV200 = ALLOW_MOCK_MODE ? buildMockAdminStudentsV200() : [];
let mockAdminStudentGroupsV240 = ALLOW_MOCK_MODE ? buildMockAdminStudentGroupsV240() : [];
let mockAdminLiInstitutionsV240 = ALLOW_MOCK_MODE ? buildMockAdminLiInstitutionsV240() : [];
let mockAdminStaffV210 = ALLOW_MOCK_MODE ? [
  { staff_id: "W001", nama: "Warden Mock", role: "WARDEN", status: "Aktif", email: "", no_tel: "", catatan: "", pin_configured: true },
  { staff_id: "G001", nama: "Guard Mock", role: "GUARD", status: "Aktif", email: "", no_tel: "", catatan: "", pin_configured: true }
] : [];
let mockAdminReadErrorPendingV200 = ALLOW_MOCK_MODE
  && new URLSearchParams(window.location.search).get("mockAdminError") === "1";
let mockAdminConflictPendingV200 = ALLOW_MOCK_MODE
  && new URLSearchParams(window.location.search).get("mockAdminConflict") === "1";
let mockPublicOutingTypesErrorPendingV200 = ALLOW_MOCK_MODE
  && new URLSearchParams(window.location.search).get("mockOutingTypes") === "error-once";
let mockAnnouncementBannerV1 = {
  text: "Makluman contoh untuk pengguna yang telah log masuk.",
  active: true,
  important: false,
  updated_at: new Date().toISOString(),
  updated_by: "ADMIN-MOCK"
};
let mockNoGuardDepartureEnabled = false;
const guardActionLocks = {};
const wardenActionLocks = {};
const departureConfirmationActionLocks = {};
const guardianContactRequestLocks = {};
const DEBUG_STUDENT_RECORDS = false;
const RETURN_SELFIE_STATUS = {
  pending: "BELUM_HANTAR",
  submitted: "SUDAH_HANTAR",
  notRequired: "TIDAK_DIPERLUKAN"
};
const returnSelfieDrafts = new Map();

const els = {
  todayDate: document.querySelector("#todayDate"),
  todayDay: document.querySelector("#todayDay"),
  currentTime: document.querySelector("#currentTime"),
  appShell: document.querySelector(".app-shell"),
  authLoading: document.querySelector("#authLoading"),
  authLoadingTitle: document.querySelector("#authLoadingTitle"),
  authLoadingDetail: document.querySelector("#authLoadingDetail"),
  accessScreen: document.querySelector("#accessScreen"),
  appWorkspace: document.querySelector("#appWorkspace"),
  studentLoginPanel: document.querySelector("#studentLoginPanel"),
  wardenLoginPanel: document.querySelector("#wardenLoginPanel"),
  guardLoginPanel: document.querySelector("#guardLoginPanel"),
  adminLoginPanel: document.querySelector("#adminLoginPanel"),
  adminIdentityInput: document.querySelector("#adminIdentityInput"),
  adminPinInput: document.querySelector("#adminPinInput"),
  adminLoginButton: document.querySelector("#adminLoginButton"),
  adminLoginMessage: document.querySelector("#adminLoginMessage"),
  roleGrid: document.querySelector("#roleGrid"),
  studentLoginSelect: document.querySelector("#studentLoginSelect"),
  studentClassFilter: document.querySelector("#studentClassFilter"),
  studentLoginGroupLabel: document.querySelector("#studentLoginGroupLabel"),
  matricInput: document.querySelector("#matricInput"),
  studentRememberInput: document.querySelector("#studentRememberInput"),
  studentLoginMessage: document.querySelector("#studentLoginMessage"),
  wardenSelect: document.querySelector("#wardenSelect"),
  wardenLoginMessage: null,
  wardenPinInput: null,
  wardenRememberInput: null,
  guardSelect: document.querySelector("#guardSelect"),
  guardLoginMessage: null,
  guardPinInput: null,
  guardRememberInput: null,
  logoutButton: document.querySelector("#logoutButton"),
  sessionRole: document.querySelector("#sessionRole"),
  sessionName: document.querySelector("#sessionName"),
  ruleNotice: document.querySelector("#ruleNotice"),
  announcementBanner: document.querySelector("#announcementBanner"),
  announcementBannerLabel: document.querySelector("#announcementBannerLabel"),
  announcementBannerViewport: document.querySelector("#announcementBannerViewport"),
  announcementBannerTrack: document.querySelector("#announcementBannerTrack"),
  announcementBannerText: document.querySelector("#announcementBannerText"),
  announcementBannerRepeat: document.querySelector("#announcementBannerRepeat"),
  announcementBannerUpdated: document.querySelector("#announcementBannerUpdated"),
  loggedStudentName: document.querySelector("#loggedStudentName"),
  loggedStudentMeta: document.querySelector("#loggedStudentMeta"),
  studentIdentityProfilePhoto: document.querySelector("#studentIdentityProfilePhoto"),
  studentProfilePhotoUpdated: document.querySelector("#studentProfilePhotoUpdated"),
  studentProfilePhotoPicker: document.querySelector("#studentProfilePhotoPicker"),
  studentProfilePhotoCameraInput: document.querySelector("#studentProfilePhotoCameraInput"),
  studentProfilePhotoGalleryInput: document.querySelector("#studentProfilePhotoGalleryInput"),
  studentProfilePhotoMessage: document.querySelector("#studentProfilePhotoMessage"),
  profilePhotoSourceModal: document.querySelector("#profilePhotoSourceModal"),
  profilePhotoCameraButton: document.querySelector("#profilePhotoCameraButton"),
  profilePhotoGalleryButton: document.querySelector("#profilePhotoGalleryButton"),
  profilePhotoSourceCancel: document.querySelector("#profilePhotoSourceCancel"),
  profilePhotoModal: document.querySelector("#profilePhotoModal"),
  profilePhotoModalClose: document.querySelector("#profilePhotoModalClose"),
  profilePhotoModalImage: document.querySelector("#profilePhotoModalImage"),
  profilePhotoModalName: document.querySelector("#profilePhotoModalName"),
  profilePhotoModalMeta: document.querySelector("#profilePhotoModalMeta"),
  profilePhotoModalStatus: document.querySelector("#profilePhotoModalStatus"),
  profilePhotoModalRetry: document.querySelector("#profilePhotoModalRetry"),
  requestTypeSelect: document.querySelector("#requestTypeSelect"),
  studentOutingTypesState: document.querySelector("#studentOutingTypesState"),
  studentOutingTypesMessage: document.querySelector("#studentOutingTypesMessage"),
  studentOutingTypesRetryButton: document.querySelector("#studentOutingTypesRetryButton"),
  emergencyFields: document.querySelector("#emergencyFields"),
  overnightFields: document.querySelector("#overnightFields"),
  studentRequestSection: document.querySelector("#studentRequestSection"),
  studentActiveRequestNotice: document.querySelector("#studentActiveRequestNotice"),
  requestForm: document.querySelector("#requestForm"),
  purposeInput: document.querySelector("#purposeInput"),
  locationInput: document.querySelector("#locationInput"),
  leaveDateInput: document.querySelector("#leaveDateInput"),
  returnDateInput: document.querySelector("#returnDateInput"),
  expectedReturnTimeInput: document.querySelector("#expectedReturnTimeInput"),
  plannedDepartureTimeInput: document.querySelector("#plannedDepartureTimeInput"),
  vehicleTypeSelect: document.querySelector("#vehicleTypeSelect"),
  vehicleDetailInput: document.querySelector("#vehicleDetailInput"),
  specialRequestFields: document.querySelector("#specialRequestFields"),
  specialRequestInput: document.querySelector("#specialRequestInput"),
  vehicleEntryInput: document.querySelector("#vehicleEntryInput"),
  emergencyReasonInput: document.querySelector("#emergencyReasonInput"),
  guardianPhoneInput: document.querySelector("#guardianPhoneInput"),
  guardianRelationSelect: document.querySelector("#guardianRelationSelect"),
  emergencyNoteInput: document.querySelector("#emergencyNoteInput"),
  studentMessage: document.querySelector("#studentMessage"),
  studentCurrentStatus: document.querySelector("#studentCurrentStatus"),
  studentHistoryRefreshControls: document.querySelector("#studentHistoryRefreshControls"),
  studentAnnualSummary: document.querySelector("#studentAnnualSummary"),
  studentRecordsList: document.querySelector("#studentRecordsList"),
  studentCancelModal: document.querySelector("#studentCancelModal"),
  studentCancelForm: document.querySelector("#studentCancelForm"),
  studentCancelReason: document.querySelector("#studentCancelReason"),
  studentCancelError: document.querySelector("#studentCancelError"),
  studentCancelConfirm: document.querySelector("#studentCancelConfirm"),
  studentCancelBack: document.querySelector("#studentCancelBack"),
  studentRefreshButton: null,
  studentLastUpdated: null,
  wardenList: document.querySelector("#wardenList"),
  wardenDepartureConfirmationList: document.querySelector("#wardenDepartureConfirmationList"),
  wardenApprovedList: document.querySelector("#wardenApprovedList"),
  wardenSemesterChecklist: null,
  wardenSemesterCount: null,
  wardenSemesterSummary: null,
  wardenSemesterList: null,
  wardenChecklistFilterButtons: null,
  wardenCopyNamesButton: null,
  wardenRefreshPanel: null,
  wardenRefreshButton: null,
  wardenLastUpdated: null,
  wardenLoading: null,
  wardenReloadAction: null,
  guardApprovedList: document.querySelector("#guardApprovedList"),
  guardOutList: document.querySelector("#guardOutList"),
  guardVehiclesList: document.querySelector("#guardVehiclesList"),
  guardVehiclesCount: document.querySelector("#guardVehiclesCount"),
  guardRefreshButton: null,
  guardLastUpdated: null,
  guardOperationalControls: document.querySelector("#guardOperationalControls"),
  guardStudentSearch: document.querySelector("#guardStudentSearch"),
  guardSearchClear: document.querySelector("#guardSearchClear"),
  allRecordsList: document.querySelector("#allRecordsList"),
  countPending: document.querySelector("#countPending"),
  countApproved: document.querySelector("#countApproved"),
  countOut: document.querySelector("#countOut"),
  countReturned: document.querySelector("#countReturned"),
  countLate: document.querySelector("#countLate"),
  countNotReturned: document.querySelector("#countNotReturned"),
  countEmergency: document.querySelector("#countEmergency"),
  adminDashboard: document.querySelector("#admin"),
  adminStatisticsButton: document.querySelector("#adminStatisticsButton"),
  adminStatisticsPanel: document.querySelector("#adminStatisticsPanel"),
  adminOutingTab: document.querySelector("#adminOutingTab"),
  adminStudentsTab: document.querySelector("#adminStudentsTab"),
  adminMonitoringTab: document.querySelector("#adminMonitoringTab"),
  adminMasterTab: document.querySelector("#adminMasterTab"),
  adminStaffTab: document.querySelector("#adminStaffTab"),
  adminAnnouncementTab: document.querySelector("#adminAnnouncementTab"),
  adminOutingSettingsPanel: document.querySelector("#adminOutingSettingsPanel"),
  adminStudentManagementPanel: document.querySelector("#adminStudentManagementPanel"),
  adminMonitoringPanel: document.querySelector("#adminMonitoringPanel"),
  adminMasterPanel: document.querySelector("#adminMasterPanel"),
  adminStaffPanel: document.querySelector("#adminStaffPanel"),
  adminAnnouncementPanel: document.querySelector("#adminAnnouncementPanel"),
  adminDashboardMessage: document.querySelector("#adminDashboardMessage"),
  adminTypeList: document.querySelector("#adminTypeList"),
  adminRefreshButton: document.querySelector("#adminRefreshButton"),
  adminAddTypeButton: document.querySelector("#adminAddTypeButton"),
  adminTypeEditor: document.querySelector("#adminTypeEditor"),
  adminEditorTitle: document.querySelector("#adminEditorTitle"),
  adminEditorCancelButton: document.querySelector("#adminEditorCancelButton"),
  adminOutingTypeForm: document.querySelector("#adminOutingTypeForm"),
  adminConfigVersionInput: document.querySelector("#adminConfigVersionInput"),
  adminTypeCodeInput: document.querySelector("#adminTypeCodeInput"),
  adminDisplayNameInput: document.querySelector("#adminDisplayNameInput"),
  adminDescriptionInput: document.querySelector("#adminDescriptionInput"),
  adminSortOrderInput: document.querySelector("#adminSortOrderInput"),
  adminActiveField: document.querySelector("#adminActiveField"),
  adminActiveInput: document.querySelector("#adminActiveInput"),
  adminOpenDateInput: document.querySelector("#adminOpenDateInput"),
  adminCloseDateInput: document.querySelector("#adminCloseDateInput"),
  adminClearOpenDateButton: document.querySelector("#adminClearOpenDateButton"),
  adminClearCloseDateButton: document.querySelector("#adminClearCloseDateButton"),
  adminOpenTimeInput: document.querySelector("#adminOpenTimeInput"),
  adminCloseTimeInput: document.querySelector("#adminCloseTimeInput"),
  adminClearOpenTimeButton: document.querySelector("#adminClearOpenTimeButton"),
  adminClearCloseTimeButton: document.querySelector("#adminClearCloseTimeButton"),
  adminDepartureAllowedDays: document.querySelector("#adminDepartureAllowedDays"),
  adminEarliestDepartureTimeInput: document.querySelector("#adminEarliestDepartureTimeInput"),
  adminClearEarliestDepartureTimeButton: document.querySelector("#adminClearEarliestDepartureTimeButton"),
  adminFixedReturnTimeInput: document.querySelector("#adminFixedReturnTimeInput"),
  adminClearFixedReturnTimeButton: document.querySelector("#adminClearFixedReturnTimeButton"),
  adminAllowedDays: document.querySelector("#adminAllowedDays"),
  adminSameDayInput: document.querySelector("#adminSameDayInput"),
  adminRequireLeaveDateInput: document.querySelector("#adminRequireLeaveDateInput"),
  adminRequireReturnDateInput: document.querySelector("#adminRequireReturnDateInput"),
  adminRequireReturnTimeInput: document.querySelector("#adminRequireReturnTimeInput"),
  adminRequireDepartureTimeInput: document.querySelector("#adminRequireDepartureTimeInput"),
  adminRequireGuardianPhoneInput: document.querySelector("#adminRequireGuardianPhoneInput"),
  adminRequireGuardianRelationInput: document.querySelector("#adminRequireGuardianRelationInput"),
  adminRequireEmergencyReasonInput: document.querySelector("#adminRequireEmergencyReasonInput"),
  adminRequirePurposeInput: document.querySelector("#adminRequirePurposeInput"),
  adminRequireLocationInput: document.querySelector("#adminRequireLocationInput"),
  adminRequireVehicleInput: document.querySelector("#adminRequireVehicleInput"),
  adminRequireWardenApprovalInput: document.querySelector("#adminRequireWardenApprovalInput"),
  adminRequireSelfieInput: document.querySelector("#adminRequireSelfieInput"),
  adminEditorMessage: document.querySelector("#adminEditorMessage"),
  adminSaveTypeButton: document.querySelector("#adminSaveTypeButton"),
  adminStudentsRefreshButton: document.querySelector("#adminStudentsRefreshButton"),
  adminAddStudentButton: document.querySelector("#adminAddStudentButton"),
  adminStudentClassFilter: document.querySelector("#adminStudentClassFilter"),
  adminStudentStatusFilter: document.querySelector("#adminStudentStatusFilter"),
  adminStudentSearchInput: document.querySelector("#adminStudentSearchInput"),
  adminStudentsMessage: document.querySelector("#adminStudentsMessage"),
  adminStudentList: document.querySelector("#adminStudentList"),
  adminStudentEditor: document.querySelector("#adminStudentEditor"),
  adminStudentEditorTitle: document.querySelector("#adminStudentEditorTitle"),
  adminStudentEditorCancelButton: document.querySelector("#adminStudentEditorCancelButton"),
  adminStudentForm: document.querySelector("#adminStudentForm"),
  adminStudentIdInput: document.querySelector("#adminStudentIdInput"),
  adminStudentMatricInput: document.querySelector("#adminStudentMatricInput"),
  adminStudentNameInput: document.querySelector("#adminStudentNameInput"),
  adminStudentEmailInput: document.querySelector("#adminStudentEmailInput"),
  adminStudentPhoneInput: document.querySelector("#adminStudentPhoneInput"),
  adminStudentClassInput: document.querySelector("#adminStudentClassInput"),
  adminStudentGenderInput: document.querySelector("#adminStudentGenderInput"),
  adminStudentStatusInput: document.querySelector("#adminStudentStatusInput"),
  adminStudentNoteInput: document.querySelector("#adminStudentNoteInput"),
  adminStudentEditorMessage: document.querySelector("#adminStudentEditorMessage"),
  adminSaveStudentButton: document.querySelector("#adminSaveStudentButton"),
  adminStudentPeopleSubtab: document.querySelector("#adminStudentPeopleSubtab"),
  adminStudentGroupsSubtab: document.querySelector("#adminStudentGroupsSubtab"),
  adminLiInstitutionsSubtab: document.querySelector("#adminLiInstitutionsSubtab"),
  adminStudentPeoplePanel: document.querySelector("#adminStudentPeoplePanel"),
  adminStudentGroupsPanel: document.querySelector("#adminStudentGroupsPanel"),
  adminLiInstitutionsPanel: document.querySelector("#adminLiInstitutionsPanel"),
  adminStudentConfigStatus: document.querySelector("#adminStudentConfigStatus"),
  adminStudentConfigStatusLabel: document.querySelector("#adminStudentConfigStatusLabel"),
  adminStudentConfigStatusDetail: document.querySelector("#adminStudentConfigStatusDetail"),
  adminStudentConfigIssues: document.querySelector("#adminStudentConfigIssues"),
  adminStudentReadinessRefreshButton: document.querySelector("#adminStudentReadinessRefreshButton"),
  adminStudentMigrationDryRunButton: document.querySelector("#adminStudentMigrationDryRunButton"),
  adminStudentMigrationResult: document.querySelector("#adminStudentMigrationResult"),
  adminStudentMigrationConfirmInput: document.querySelector("#adminStudentMigrationConfirmInput"),
  adminStudentMigrationApplyButton: document.querySelector("#adminStudentMigrationApplyButton"),
  adminStudentMigrationMessage: document.querySelector("#adminStudentMigrationMessage"),
  adminDynamicLoginStatus: document.querySelector("#adminDynamicLoginStatus"),
  adminDynamicLoginConfirmLabel: document.querySelector("#adminDynamicLoginConfirmLabel"),
  adminDynamicLoginConfirmInput: document.querySelector("#adminDynamicLoginConfirmInput"),
  adminDynamicLoginEnableButton: document.querySelector("#adminDynamicLoginEnableButton"),
  adminDynamicLoginDisableButton: document.querySelector("#adminDynamicLoginDisableButton"),
  adminDynamicLoginMessage: document.querySelector("#adminDynamicLoginMessage"),
  adminStudentInstitutionField: document.querySelector("#adminStudentInstitutionField"),
  adminStudentInstitutionInput: document.querySelector("#adminStudentInstitutionInput"),
  adminStudentGroupsRefreshButton: document.querySelector("#adminStudentGroupsRefreshButton"),
  adminAddStudentGroupButton: document.querySelector("#adminAddStudentGroupButton"),
  adminStudentGroupsMessage: document.querySelector("#adminStudentGroupsMessage"),
  adminStudentGroupList: document.querySelector("#adminStudentGroupList"),
  adminStudentGroupEditor: document.querySelector("#adminStudentGroupEditor"),
  adminStudentGroupEditorTitle: document.querySelector("#adminStudentGroupEditorTitle"),
  adminStudentGroupCancelButton: document.querySelector("#adminStudentGroupCancelButton"),
  adminStudentGroupForm: document.querySelector("#adminStudentGroupForm"),
  adminStudentGroupVersionInput: document.querySelector("#adminStudentGroupVersionInput"),
  adminStudentGroupCodeInput: document.querySelector("#adminStudentGroupCodeInput"),
  adminStudentGroupNameInput: document.querySelector("#adminStudentGroupNameInput"),
  adminStudentGroupSortInput: document.querySelector("#adminStudentGroupSortInput"),
  adminStudentGroupActiveField: document.querySelector("#adminStudentGroupActiveField"),
  adminStudentGroupActiveInput: document.querySelector("#adminStudentGroupActiveInput"),
  adminStudentGroupEditorMessage: document.querySelector("#adminStudentGroupEditorMessage"),
  adminSaveStudentGroupButton: document.querySelector("#adminSaveStudentGroupButton"),
  adminLiInstitutionsRefreshButton: document.querySelector("#adminLiInstitutionsRefreshButton"),
  adminAddLiInstitutionButton: document.querySelector("#adminAddLiInstitutionButton"),
  adminLiInstitutionsMessage: document.querySelector("#adminLiInstitutionsMessage"),
  adminLiInstitutionList: document.querySelector("#adminLiInstitutionList"),
  adminLiInstitutionEditor: document.querySelector("#adminLiInstitutionEditor"),
  adminLiInstitutionEditorTitle: document.querySelector("#adminLiInstitutionEditorTitle"),
  adminLiInstitutionCancelButton: document.querySelector("#adminLiInstitutionCancelButton"),
  adminLiInstitutionForm: document.querySelector("#adminLiInstitutionForm"),
  adminLiInstitutionVersionInput: document.querySelector("#adminLiInstitutionVersionInput"),
  adminLiInstitutionCodeInput: document.querySelector("#adminLiInstitutionCodeInput"),
  adminLiInstitutionNameInput: document.querySelector("#adminLiInstitutionNameInput"),
  adminLiInstitutionSortInput: document.querySelector("#adminLiInstitutionSortInput"),
  adminLiInstitutionActiveField: document.querySelector("#adminLiInstitutionActiveField"),
  adminLiInstitutionActiveInput: document.querySelector("#adminLiInstitutionActiveInput"),
  adminLiInstitutionEditorMessage: document.querySelector("#adminLiInstitutionEditorMessage"),
  adminSaveLiInstitutionButton: document.querySelector("#adminSaveLiInstitutionButton"),
  adminAnnouncementForm: document.querySelector("#adminAnnouncementForm"),
  adminAnnouncementText: document.querySelector("#adminAnnouncementText"),
  adminAnnouncementImportant: document.querySelector("#adminAnnouncementImportant"),
  adminAnnouncementActive: document.querySelector("#adminAnnouncementActive"),
  adminAnnouncementState: document.querySelector("#adminAnnouncementState"),
  adminAnnouncementMessage: document.querySelector("#adminAnnouncementMessage"),
  adminAnnouncementSaveButton: document.querySelector("#adminAnnouncementSaveButton"),
  adminNoGuardDepartureForm: document.querySelector("#adminNoGuardDepartureForm"),
  adminNoGuardDepartureEnabled: document.querySelector("#adminNoGuardDepartureEnabled"),
  adminNoGuardDepartureState: document.querySelector("#adminNoGuardDepartureState"),
  adminNoGuardDepartureMessage: document.querySelector("#adminNoGuardDepartureMessage"),
  adminNoGuardDepartureSaveButton: document.querySelector("#adminNoGuardDepartureSaveButton"),
  adminMonitoringRefreshButton: document.querySelector("#adminMonitoringRefreshButton"),
  adminMonitoringMessage: document.querySelector("#adminMonitoringMessage"),
  adminMonitoringUpdated: document.querySelector("#adminMonitoringUpdated"),
  adminMonitoringKpis: document.querySelector("#adminMonitoringKpis"),
  adminCurrentHostelRoster: document.querySelector("#adminCurrentHostelRoster"),
  adminCurrentHostelStatus: document.querySelector("#adminCurrentHostelStatus"),
  adminActionQueue: document.querySelector("#adminActionQueue"),
  adminMonitoringList: document.querySelector("#adminMonitoringList"),
  wardenCurrentHostelRoster: document.querySelector("#wardenCurrentHostelRoster"),
  adminReportActions: document.querySelector("#adminReportActions"),
  adminMasterRefreshButton: document.querySelector("#adminMasterRefreshButton"),
  adminMasterSearch: document.querySelector("#adminMasterSearch"),
  adminMasterMonth: document.querySelector("#adminMasterMonth"),
  adminMasterYear: document.querySelector("#adminMasterYear"),
  adminMasterClass: document.querySelector("#adminMasterClass"),
  adminMasterType: document.querySelector("#adminMasterType"),
  adminMasterStatus: document.querySelector("#adminMasterStatus"),
  adminMasterMessage: document.querySelector("#adminMasterMessage"),
  adminMasterBody: document.querySelector("#adminMasterBody"),
  adminMasterPrev: document.querySelector("#adminMasterPrev"),
  adminMasterNext: document.querySelector("#adminMasterNext"),
  adminMasterPage: document.querySelector("#adminMasterPage"),
  adminConfigStatus: document.querySelector("#adminConfigStatus"),
  adminConfigStatusSummary: document.querySelector("#adminConfigStatusSummary"),
  adminConfigStatusLabel: document.querySelector("#adminConfigStatusLabel"),
  adminConfigStatusDetails: document.querySelector("#adminConfigStatusDetails"),
  adminConfigReadinessReasons: document.querySelector("#adminConfigReadinessReasons"),
  adminStaffRefreshButton: document.querySelector("#adminStaffRefreshButton"),
  adminStaffAddButton: document.querySelector("#adminStaffAddButton"),
  adminStaffSearch: document.querySelector("#adminStaffSearch"),
  adminStaffMessage: document.querySelector("#adminStaffMessage"),
  adminStaffList: document.querySelector("#adminStaffList"),
  adminStaffEditor: document.querySelector("#adminStaffEditor"),
  adminStaffEditorTitle: document.querySelector("#adminStaffEditorTitle"),
  adminStaffCancelButton: document.querySelector("#adminStaffCancelButton"),
  adminStaffForm: document.querySelector("#adminStaffForm"),
  adminStaffId: document.querySelector("#adminStaffId"),
  adminStaffRole: document.querySelector("#adminStaffRole"),
  adminStaffName: document.querySelector("#adminStaffName"),
  adminStaffEmail: document.querySelector("#adminStaffEmail"),
  adminStaffPhone: document.querySelector("#adminStaffPhone"),
  adminStaffPin: document.querySelector("#adminStaffPin"),
  adminStaffPinHint: document.querySelector("#adminStaffPinHint"),
  adminStaffStatus: document.querySelector("#adminStaffStatus"),
  adminStaffNote: document.querySelector("#adminStaffNote"),
  adminStaffEditorMessage: document.querySelector("#adminStaffEditorMessage"),
  adminStaffSaveButton: document.querySelector("#adminStaffSaveButton"),
  appVersionText: document.querySelector("#appVersionText"),
  betaApiIndicator: document.querySelector("#betaApiIndicator"),
  dataModeIndicator: null,
  liveRetryButton: null
};

document.querySelectorAll("[data-role-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.roleChoice === "admin") {
      deactivatePublicMonitoringPanelV200();
      showAdminLoginPanelV200();
      return;
    }
    if (els.adminLoginPanel) {
      els.adminLoginPanel.classList.remove("active");
    }
    const roleChoice = button.dataset.roleChoice;
    showLoginPanel(roleChoice);
    scheduleIntentionalScrollV200(getAccessPanelForRoleV200(roleChoice));
  });
});

function getAccessPanelForRoleV200(role) {
  const panels = {
    student: els.studentLoginPanel,
    warden: els.wardenLoginPanel,
    guard: els.guardLoginPanel
  };
  return panels[role] || null;
}

function prefersReducedMotionV200() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

function setRollingNumber(element, targetValue, stateKey) {
  if (!element) return false;
  const target = Math.max(0, Math.round(Number(targetValue) || 0));
  const key = stateKey || element;
  const storedValue = rollingNumberValues.get(key);
  const startValue = Number.isFinite(storedValue)
    ? storedValue
    : 0;
  const activeFrame = rollingNumberFrames.get(key);
  if (activeFrame !== undefined && typeof window.cancelAnimationFrame === "function") {
    window.cancelAnimationFrame(activeFrame);
  }
  rollingNumberFrames.delete(key);
  rollingNumberValues.set(key, target);
  element.classList.add("rolling-number");
  element.setAttribute("aria-label", String(target));
  element.style.minWidth = `${Math.max(String(startValue).length, String(target).length)}ch`;

  if (startValue === target || prefersReducedMotionV200() || typeof window.requestAnimationFrame !== "function") {
    element.textContent = String(target);
    return false;
  }

  element.textContent = String(startValue);
  let startedAt = null;
  const duration = 450;
  const step = (timestamp) => {
    if (startedAt === null) startedAt = timestamp;
    const progress = Math.min(1, Math.max(0, (timestamp - startedAt) / duration));
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.round(startValue + ((target - startValue) * eased)));
    if (progress < 1) {
      rollingNumberFrames.set(key, window.requestAnimationFrame(step));
      return;
    }
    element.textContent = String(target);
    rollingNumberFrames.delete(key);
  };
  rollingNumberFrames.set(key, window.requestAnimationFrame(step));
  return true;
}

function animateRollingNumbers(container, namespace) {
  if (!container) return;
  container.querySelectorAll("[data-rolling-number]").forEach((element, index) => {
    const itemKey = element.dataset.rollingKey || String(index);
    setRollingNumber(element, element.dataset.rollingNumber, `${namespace}:${itemKey}`);
  });
}

function isIntentionalNavigationV200(eventOrOptions) {
  return Boolean(eventOrOptions && (
    eventOrOptions.type === "click" || eventOrOptions.intentional === true
  ));
}

function scheduleIntentionalScrollV200(target) {
  if (!target || typeof target.scrollIntoView !== "function") return;
  const scroll = () => target.scrollIntoView({
    behavior: prefersReducedMotionV200() ? "auto" : "smooth",
    block: "start"
  });
  if (typeof window.requestAnimationFrame === "function") {
    window.requestAnimationFrame(scroll);
  } else {
    scroll();
  }
}

function setupAccessEnhancements() {
  setupClayRoleNav();
  setupStaffPinFields();
  setupStudentClassFilter();
  setupStudentLiClassV200();
  setupStudentOutingTypesV200();
  setupMonitoringPanel();
  setupStatisticsPanel();
  setupAdminDashboardV200();
  setupScopedEnterSubmissionV211();
  setupStudentProfilePhotoControls();
  setupProfilePhotoPreview();
}

function setupStudentLiClassV200() {
  const liButton = document.querySelector('[data-student-class="LI"]');
  if (liButton && liButton.dataset.liReady !== "1") {
    liButton.dataset.liReady = "1";
    liButton.addEventListener("click", () => {
      selectedStudentLoginClass = "LI";
      refreshStudentClassChoicesV200();
    });
  }
  refreshStudentClassChoicesV200();
}

function refreshStudentClassChoicesV200() {
  if (!els.studentClassFilter) return;
  const hasLiStudents = students.some((student) => String(student.className || student.kelas || "").trim().toUpperCase() === "LI");
  const liButton = els.studentClassFilter.querySelector('[data-student-class="LI"]');
  if (liButton) liButton.hidden = !hasLiStudents;
  let selectionChanged = false;
  if (selectedStudentLoginClass === "LI" && !hasLiStudents) {
    selectedStudentLoginClass = students.some((student) => String(student.className || student.kelas || "").trim().toUpperCase() === "A2")
      ? "A2"
      : "A3";
    selectionChanged = true;
  }
  els.studentClassFilter.querySelectorAll("[data-student-class]").forEach((button) => {
    const active = button.dataset.studentClass === selectedStudentLoginClass;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (selectedStudentLoginClass === "LI") renderLiStudentLoginOptionsV200();
  if (selectionChanged && typeof renderStudentDropdownState === "function") renderStudentDropdownState();
}

function renderLiStudentLoginOptionsV200() {
  if (!els.studentLoginSelect) return;
  const liStudents = students.filter((student) => String(student.className || student.kelas || "").trim().toUpperCase() === "LI");
  if (!liStudents.length) {
    els.studentLoginSelect.innerHTML = '<option value="">Tiada pelajar LI ditemui</option>';
    els.studentLoginSelect.disabled = true;
    return;
  }
  els.studentLoginSelect.innerHTML = '<option value="">Pilih nama pelajar</option>' + liStudents.map((student) =>
    `<option value="${escapeHtml(student.id || student.student_id || "")}">${escapeHtml(student.name || student.nama || "-")}</option>`
  ).join("");
  els.studentLoginSelect.disabled = false;
}

function showAdminLoginPanelV200() {
  document.querySelectorAll(".access-panel").forEach((panel) => panel.classList.remove("active"));
  document.querySelectorAll("[data-role-choice]").forEach((button) => {
    const active = button.dataset.roleChoice === "admin";
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (els.adminLoginPanel) {
    els.adminLoginPanel.classList.add("active");
  }
  setAdminLoginMessageV200("");
  if (els.adminIdentityInput) {
    els.adminIdentityInput.focus();
  }
}

function setupAdminDashboardV200() {
  if (!els.adminLoginPanel || els.adminLoginPanel.dataset.ready === "1") {
    return;
  }
  els.adminLoginPanel.dataset.ready = "1";
  els.adminLoginPanel.addEventListener("submit", handleAdminLoginV200);
  els.adminRefreshButton.addEventListener("click", loadAdminOutingTypesV200);
  els.adminAddTypeButton.addEventListener("click", openAdminCreateEditorV200);
  els.adminEditorCancelButton.addEventListener("click", closeAdminEditorV200);
  els.adminOutingTypeForm.addEventListener("submit", handleAdminTypeSubmitV200);
  if (els.adminClearOpenDateButton) {
    els.adminClearOpenDateButton.addEventListener("click", () => clearAdminOptionalInputV240(els.adminOpenDateInput));
  }
  if (els.adminClearCloseDateButton) {
    els.adminClearCloseDateButton.addEventListener("click", () => clearAdminOptionalInputV240(els.adminCloseDateInput));
  }
  if (els.adminClearOpenTimeButton) {
    els.adminClearOpenTimeButton.addEventListener("click", () => clearAdminTimeInputV200(els.adminOpenTimeInput));
  }
  if (els.adminClearCloseTimeButton) {
    els.adminClearCloseTimeButton.addEventListener("click", () => clearAdminTimeInputV200(els.adminCloseTimeInput));
  }
  if (els.adminClearEarliestDepartureTimeButton) {
    els.adminClearEarliestDepartureTimeButton.addEventListener("click", () => clearAdminTimeInputV200(els.adminEarliestDepartureTimeInput));
  }
  if (els.adminClearFixedReturnTimeButton) {
    els.adminClearFixedReturnTimeButton.addEventListener("click", () => clearAdminTimeInputV200(els.adminFixedReturnTimeInput));
  }
  els.adminTypeList.addEventListener("click", handleAdminTypeListActionV200);
  if (els.adminOutingTab) {
    els.adminOutingTab.addEventListener("click", () => setAdminSectionV200("outing"));
  }
  if (els.adminStudentsTab) {
    els.adminStudentsTab.addEventListener("click", () => setAdminSectionV200("students"));
  }
  if (els.adminMonitoringTab) els.adminMonitoringTab.addEventListener("click", () => setAdminSectionV200("monitoring"));
  if (els.adminMasterTab) els.adminMasterTab.addEventListener("click", () => setAdminSectionV200("master"));
  if (els.adminStaffTab) els.adminStaffTab.addEventListener("click", () => setAdminSectionV200("staff"));
  if (els.adminAnnouncementTab) els.adminAnnouncementTab.addEventListener("click", () => setAdminSectionV200("announcement"));
  if (els.adminAnnouncementForm) els.adminAnnouncementForm.addEventListener("submit", saveAdminAnnouncementV1);
  if (els.adminNoGuardDepartureForm) els.adminNoGuardDepartureForm.addEventListener("submit", saveAdminNoGuardDepartureConfig);
  if (els.adminMonitoringRefreshButton) els.adminMonitoringRefreshButton.addEventListener("click", loadAdminMonitoringV210);
  if (els.adminMonitoringList) els.adminMonitoringList.addEventListener("click", handleAdminCloseRequestV247);
  if (els.adminActionQueue) els.adminActionQueue.addEventListener("click", handleAdminCloseRequestV247);
  if (els.adminMonitoringKpis) els.adminMonitoringKpis.addEventListener("click", (event) => {
    const button = event.target.closest("[data-monitor-filter]");
    if (button) { adminMonitoringFilterV210 = button.dataset.monitorFilter; renderAdminMonitoringV210(); }
  });
  if (els.adminMasterRefreshButton) els.adminMasterRefreshButton.addEventListener("click", () => loadAdminMasterV210(1));
  if (els.adminMasterPrev) els.adminMasterPrev.addEventListener("click", () => loadAdminMasterV210(adminMasterV210.page - 1));
  if (els.adminMasterNext) els.adminMasterNext.addEventListener("click", () => loadAdminMasterV210(adminMasterV210.page + 1));
  if (els.adminMasterSearch) els.adminMasterSearch.addEventListener("keydown", (event) => { if (event.key === "Enter") loadAdminMasterV210(1); });
  if (els.adminMasterBody) els.adminMasterBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-master-details]");
    if (button) document.querySelector(`#admin-master-details-${CSS.escape(button.dataset.masterDetails)}`).hidden = !document.querySelector(`#admin-master-details-${CSS.escape(button.dataset.masterDetails)}`).hidden;
  });
  if (els.adminStaffRefreshButton) els.adminStaffRefreshButton.addEventListener("click", loadAdminStaffV210);
  if (els.adminStaffAddButton) els.adminStaffAddButton.addEventListener("click", () => openAdminStaffEditorV210());
  if (els.adminStaffCancelButton) els.adminStaffCancelButton.addEventListener("click", closeAdminStaffEditorV210);
  if (els.adminStaffSearch) els.adminStaffSearch.addEventListener("input", renderAdminStaffV210);
  if (els.adminStaffForm) els.adminStaffForm.addEventListener("submit", saveAdminStaffV210);
  if (els.adminStaffList) els.adminStaffList.addEventListener("click", handleAdminStaffActionV210);
  if (els.adminStudentsRefreshButton) {
    els.adminStudentsRefreshButton.addEventListener("click", loadAdminStudentsV200);
  }
  if (els.adminAddStudentButton) {
    els.adminAddStudentButton.addEventListener("click", openAdminStudentCreateEditorV200);
  }
  if (els.adminStatisticsButton) {
    els.adminStatisticsButton.addEventListener("click", openAdminStatisticsPageV200);
  }
  if (els.adminStudentEditorCancelButton) {
    els.adminStudentEditorCancelButton.addEventListener("click", closeAdminStudentEditorV200);
  }
  if (els.adminStudentForm) {
    els.adminStudentForm.addEventListener("submit", handleAdminStudentSubmitV200);
  }
  if (els.adminStudentList) {
    els.adminStudentList.addEventListener("click", handleAdminStudentListActionV200);
  }
  [els.adminStudentClassFilter, els.adminStudentStatusFilter].forEach((control) => {
    if (control) control.addEventListener("change", renderAdminStudentsV200);
  });
  if (els.adminStudentSearchInput) {
    els.adminStudentSearchInput.addEventListener("input", renderAdminStudentsV200);
  }
  if (els.adminStudentPeopleSubtab) els.adminStudentPeopleSubtab.addEventListener("click", () => setAdminStudentSubtabV240("students"));
  if (els.adminStudentGroupsSubtab) els.adminStudentGroupsSubtab.addEventListener("click", () => setAdminStudentSubtabV240("groups"));
  if (els.adminLiInstitutionsSubtab) els.adminLiInstitutionsSubtab.addEventListener("click", () => setAdminStudentSubtabV240("institutions"));
  if (els.adminStudentClassInput) els.adminStudentClassInput.addEventListener("change", () => updateAdminStudentInstitutionFieldV240());
  if (els.adminStudentGroupsRefreshButton) els.adminStudentGroupsRefreshButton.addEventListener("click", loadAdminStudentConfigV240);
  if (els.adminLiInstitutionsRefreshButton) els.adminLiInstitutionsRefreshButton.addEventListener("click", loadAdminStudentConfigV240);
  if (els.adminStudentReadinessRefreshButton) els.adminStudentReadinessRefreshButton.addEventListener("click", refreshAdminStudentReadinessV240);
  if (els.adminStudentMigrationDryRunButton) els.adminStudentMigrationDryRunButton.addEventListener("click", runAdminStudentMigrationDryRunV240);
  if (els.adminStudentMigrationConfirmInput) els.adminStudentMigrationConfirmInput.addEventListener("change", updateAdminStudentMigrationApplyStateV240);
  if (els.adminStudentMigrationApplyButton) els.adminStudentMigrationApplyButton.addEventListener("click", applyAdminStudentMigrationV240);
  if (els.adminDynamicLoginConfirmInput) els.adminDynamicLoginConfirmInput.addEventListener("change", updateAdminDynamicLoginEnableStateV240);
  if (els.adminDynamicLoginEnableButton) els.adminDynamicLoginEnableButton.addEventListener("click", () => setAdminDynamicLoginEnabledV240(true));
  if (els.adminDynamicLoginDisableButton) els.adminDynamicLoginDisableButton.addEventListener("click", () => setAdminDynamicLoginEnabledV240(false));
  if (els.adminAddStudentGroupButton) els.adminAddStudentGroupButton.addEventListener("click", () => openAdminStudentGroupEditorV240());
  if (els.adminAddLiInstitutionButton) els.adminAddLiInstitutionButton.addEventListener("click", () => openAdminLiInstitutionEditorV240());
  if (els.adminStudentGroupCancelButton) els.adminStudentGroupCancelButton.addEventListener("click", closeAdminStudentGroupEditorV240);
  if (els.adminLiInstitutionCancelButton) els.adminLiInstitutionCancelButton.addEventListener("click", closeAdminLiInstitutionEditorV240);
  if (els.adminStudentGroupForm) els.adminStudentGroupForm.addEventListener("submit", saveAdminStudentGroupV240);
  if (els.adminLiInstitutionForm) els.adminLiInstitutionForm.addEventListener("submit", saveAdminLiInstitutionV240);
  if (els.adminStudentGroupList) els.adminStudentGroupList.addEventListener("click", handleAdminStudentGroupActionV240);
  if (els.adminLiInstitutionList) els.adminLiInstitutionList.addEventListener("click", handleAdminLiInstitutionActionV240);
  [els.adminStudentGroupCodeInput, els.adminLiInstitutionCodeInput].forEach((input) => {
    if (input) input.addEventListener("input", () => {
      if (!input.readOnly) input.value = input.value.toUpperCase().replace(/[^A-Z0-9_]/g, "");
    });
  });
  els.adminTypeCodeInput.addEventListener("input", () => {
    if (!els.adminTypeCodeInput.readOnly) {
      els.adminTypeCodeInput.value = els.adminTypeCodeInput.value
        .toUpperCase()
        .replace(/[^A-Z0-9_]/g, "");
    }
  });
  els.logoutButton.addEventListener("click", (event) => {
    if (currentSession && currentSession.role === "admin") {
      event.stopImmediatePropagation();
      exitAdminSessionV200();
    }
  }, { capture: true });
}

async function handleAdminLoginV200(event) {
  event.preventDefault();
  if (els.adminLoginButton.disabled) return;
  const identity = els.adminIdentityInput.value.trim();
  const pin = els.adminPinInput.value.trim();
  if (!identity || !pin) {
    setAdminLoginMessageV200("ID atau nama Admin dan PIN diperlukan.", true);
    return;
  }

  const authLoadingToken = showAuthLoadingV220("admin", false);
  setAdminLoginLoadingV200(true);
  setAdminLoginMessageV200("Mengesahkan akses Admin...");
  try {
    const admin = await apiPost("loginAdmin", buildAdminLoginPayloadV220(identity, pin));
    adminRuntimeCredential = {
      admin_id: admin.admin_id || "",
      nama_admin: admin.nama_admin || identity,
      pin: pin
    };
    saveAdminSessionV220({ identity, pin });
    els.adminPinInput.value = "";
    setAdminLoginMessageV200("Log masuk berjaya.");
    startAdminSessionV200(admin);
  } catch (error) {
    adminRuntimeCredential = null;
    clearSavedAdminSessionV220();
    els.adminPinInput.value = "";
    setAdminLoginMessageV200("ID atau nama Admin atau PIN tidak sah.", true);
  } finally {
    setAdminLoginLoadingV200(false);
    hideAuthLoadingV220(authLoadingToken);
  }
}

function setAdminLoginLoadingV200(isLoading) {
  if (!els.adminLoginButton) return;
  els.adminLoginButton.disabled = Boolean(isLoading);
  els.adminLoginButton.textContent = isLoading ? "Mengesahkan..." : "Masuk sebagai Admin";
  globalThis.setButtonLoadingVisualV220?.(els.adminLoginButton, isLoading);
}

function setAdminLoginMessageV200(message, isError) {
  if (!els.adminLoginMessage) return;
  els.adminLoginMessage.textContent = message || "";
  els.adminLoginMessage.classList.toggle("error", Boolean(isError));
}

function startAdminSessionV200(admin) {
  staffCurrentHostelRosterV240 = null;
  currentSession = {
    role: "admin",
    user: {
      admin_id: admin.admin_id || "",
      nama_admin: admin.nama_admin || "Admin",
      status: admin.status || "AKTIF"
    }
  };
  els.accessScreen.classList.add("hidden");
  els.appWorkspace.classList.add("active");
  document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
  els.adminDashboard.classList.add("active");
  const tabs = document.querySelector(".tabs");
  if (tabs) tabs.hidden = true;
  if (els.ruleNotice) els.ruleNotice.hidden = true;
  els.sessionRole.textContent = "Admin";
  els.sessionName.textContent = admin.nama_admin || admin.admin_id || "Admin";
  closeAdminEditorV200();
  closeAdminStudentEditorV200();
  setAdminSectionV200("monitoring");
  loadAnnouncementBannerV1();
}

function buildAdminLoginPayloadV220(identity, pin) {
  const normalizedIdentity = String(identity || "").trim();
  return {
    admin_id: normalizedIdentity,
    nama_admin: normalizedIdentity,
    pin: String(pin || "")
  };
}

function saveAdminSessionV220(credential) {
  const identity = String(credential && credential.identity || "").trim();
  const pin = String(credential && credential.pin || "");
  if (!identity || !pin) return false;

  try {
    window.sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify({
      identity,
      pin,
      expiresAt: Date.now() + ADMIN_SESSION_DURATION_MS
    }));
    return true;
  } catch (error) {
    console.warn("Unable to save Admin browser session.");
    return false;
  }
}

function getSavedAdminSessionV220() {
  try {
    const rawSession = window.sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
    if (!rawSession) return null;
    const session = JSON.parse(rawSession);
    const identity = String(session && session.identity || "").trim();
    const pin = String(session && session.pin || "");
    const expiresAt = Number(session && session.expiresAt);
    if (!identity || !pin || !Number.isFinite(expiresAt) || Date.now() >= expiresAt) {
      clearSavedAdminSessionV220();
      return false;
    }
    return { identity, pin, expiresAt };
  } catch (error) {
    clearSavedAdminSessionV220();
    return false;
  }
}

function clearSavedAdminSessionV220() {
  try {
    window.sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
  } catch (error) {
    console.warn("Unable to clear Admin browser session.");
  }
}

async function restoreSavedAdminSessionV220() {
  const saved = getSavedAdminSessionV220();
  if (saved === null) return null;
  if (saved === false) {
    showAdminLoginPanelV200();
    setAdminLoginMessageV200("Sesi Admin tamat atau tidak sah. Sila log masuk semula.", true);
    return false;
  }

  const authLoadingToken = showAuthLoadingV220("admin", true);
  try {
    const admin = await apiPost("loginAdmin", buildAdminLoginPayloadV220(saved.identity, saved.pin));
    adminRuntimeCredential = {
      admin_id: admin.admin_id || "",
      nama_admin: admin.nama_admin || saved.identity,
      pin: saved.pin
    };
    startAdminSessionV200(admin);
    return true;
  } catch (error) {
    clearSavedAdminSessionV220();
    clearAdminRuntimeCredentialV200();
    currentSession = null;
    showAdminLoginPanelV200();
    setAdminLoginMessageV200("Sesi Admin tidak dapat disahkan. Sila log masuk semula.", true);
    return false;
  } finally {
    hideAuthLoadingV220(authLoadingToken);
  }
}

function clearAdminRuntimeCredentialV200() {
  adminRuntimeCredential = null;
  staffCurrentHostelRosterV240 = null;
  adminOutingTypes = [];
  adminEditingTypeCode = "";
  clearAdminTraceReport();
  const traceStudent = document.querySelector("#adminTraceStudent");
  if (traceStudent) traceStudent.innerHTML = '<option value="">Pilih pelajar</option>';
  adminStudentsV200 = [];
  adminEditingStudentIdV200 = "";
  adminStudentGroupsV240 = [];
  adminLiInstitutionsV240 = [];
  adminEditingStudentGroupCodeV240 = "";
  adminEditingLiInstitutionCodeV240 = "";
  adminStudentConfigLoadedV240 = false;
  activeAdminStudentSubtabV240 = "students";
  activeAdminSectionV200 = "monitoring";
  adminMonitoringV210 = null;
  adminMasterV210 = { page: 1, total_pages: 1, total: 0, records: [] };
  adminStaffV210 = [];
  adminEditingStaffV210 = null;
  clearAnnouncementBannerV1();
  clearProfilePhotoSessionCaches();
  if (els.adminPinInput) els.adminPinInput.value = "";
  if (els.adminIdentityInput) els.adminIdentityInput.value = "";
  if (els.adminTypeList) els.adminTypeList.innerHTML = "";
  if (els.adminDashboardMessage) els.adminDashboardMessage.textContent = "";
  if (els.adminOutingTypeForm) els.adminOutingTypeForm.reset();
  if (els.adminTypeEditor) els.adminTypeEditor.hidden = true;
  if (els.adminStudentList) els.adminStudentList.innerHTML = "";
  if (els.adminStudentsMessage) els.adminStudentsMessage.textContent = "";
  if (els.adminMonitoringMessage) {
    els.adminMonitoringMessage.textContent = "";
    els.adminMonitoringMessage.classList.remove("error");
  }
  if (els.adminCurrentHostelStatus) {
    els.adminCurrentHostelStatus.textContent = "";
    els.adminCurrentHostelStatus.classList.remove("error");
  }
  if (els.adminCurrentHostelRoster) els.adminCurrentHostelRoster.innerHTML = "";
  if (els.adminStudentForm) els.adminStudentForm.reset();
  if (els.adminStudentEditor) els.adminStudentEditor.hidden = true;
  const tabs = document.querySelector(".tabs");
  if (tabs) tabs.hidden = false;
  if (els.ruleNotice) els.ruleNotice.hidden = false;
}

function exitAdminSessionV200() {
  hideAuthLoadingV220();
  closeProfilePhotoPreview();
  clearSavedAdminSessionV220();
  clearAdminRuntimeCredentialV200();
  staffCurrentHostelRosterV240 = null;
  currentSession = null;
  els.appWorkspace.classList.remove("active");
  els.accessScreen.classList.remove("hidden");
  document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
  document.querySelectorAll(".access-panel").forEach((panel) => panel.classList.remove("active"));
  document.querySelectorAll("[data-role-choice]").forEach((button) => button.classList.remove("active"));
  els.sessionRole.textContent = "-";
  els.sessionName.textContent = "-";
  showAdminLoginPanelV200();
}

function buildAdminCredentialPayloadV200() {
  if (!adminRuntimeCredential || !adminRuntimeCredential.pin) {
    throw new Error("Sesi Admin telah tamat. Sila log masuk semula.");
  }
  return {
    admin_id: adminRuntimeCredential.admin_id || "",
    nama_admin: adminRuntimeCredential.nama_admin || "",
    pin: adminRuntimeCredential.pin
  };
}

function buildAnnouncementViewerPayloadV1() {
  if (!currentSession) throw new Error("Akses sesi diperlukan.");
  if (currentSession.role === "admin") {
    return Object.assign({ role: "admin" }, buildAdminCredentialPayloadV200());
  }
  return buildTodayRecordsAccessPayload();
}

async function loadAnnouncementBannerV1() {
  if (!currentSession) {
    clearAnnouncementBannerV1();
    return;
  }
  const sessionAtRequest = currentSession;
  try {
    const banner = await apiPost("getAnnouncementBanner", buildAnnouncementViewerPayloadV1());
    if (currentSession !== sessionAtRequest) return;
    renderAnnouncementBannerV1(banner);
  } catch (error) {
    if (currentSession === sessionAtRequest) clearAnnouncementBannerV1();
  }
}

function renderAnnouncementBannerV1(banner) {
  if (!els.announcementBanner) return;
  const text = String(banner && banner.text || "").trim();
  const active = Boolean(banner && banner.active && text);
  if (!active) {
    clearAnnouncementBannerV1();
    return;
  }
  const important = banner.important === true;
  els.announcementBanner.hidden = false;
  els.announcementBanner.classList.toggle("is-important", important);
  els.announcementBannerLabel.textContent = important ? "⚠️ PENTING" : "📢 MAKLUMAN";
  els.announcementBannerText.textContent = text;
  els.announcementBannerRepeat.textContent = text;
  const displayTime = banner.updated_at ? formatDisplayTime(banner.updated_at) : "";
  els.announcementBannerUpdated.textContent = displayTime && displayTime !== "-"
    ? `Dikemaskini ${displayTime}`
    : "";
  updateAnnouncementTickerV1();
}

function clearAnnouncementBannerV1() {
  if (!els.announcementBanner) return;
  els.announcementBanner.hidden = true;
  els.announcementBanner.classList.remove("is-important");
  if (els.announcementBannerViewport) els.announcementBannerViewport.classList.remove("is-ticking");
  if (els.announcementBannerText) {
    els.announcementBannerText.textContent = "";
  }
  if (els.announcementBannerRepeat) els.announcementBannerRepeat.textContent = "";
  if (els.announcementBannerTrack) els.announcementBannerTrack.style.removeProperty("--announcement-scroll-duration");
  if (els.announcementBannerUpdated) els.announcementBannerUpdated.textContent = "";
}

function updateAnnouncementTickerV1() {
  if (!els.announcementBannerViewport || !els.announcementBannerTrack || !els.announcementBannerText || els.announcementBanner.hidden) return;
  const measure = () => {
    const repeatGapPixels = 48;
    const travelDistance = Math.max(1, Math.ceil(els.announcementBannerText.scrollWidth + repeatGapPixels));
    els.announcementBannerTrack.style.setProperty("--announcement-scroll-duration", `${Math.max(20, travelDistance / 24)}s`);
    els.announcementBannerViewport.classList.add("is-ticking");
  };
  if (typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(measure);
  else measure();
}

async function loadAdminNoGuardDepartureConfig() {
  if (!currentSession || currentSession.role !== "admin" || !els.adminNoGuardDepartureForm) return;
  els.adminNoGuardDepartureMessage.textContent = "Memuatkan tetapan fallback...";
  els.adminNoGuardDepartureMessage.classList.remove("error");
  try {
    const config = await apiPost("getNoGuardDepartureConfig", buildAdminCredentialPayloadV200());
    renderAdminNoGuardDepartureConfig(config);
    els.adminNoGuardDepartureMessage.textContent = "";
  } catch (error) {
    els.adminNoGuardDepartureMessage.textContent = "Tetapan fallback gagal dimuatkan. Sila cuba lagi.";
    els.adminNoGuardDepartureMessage.classList.add("error");
  }
}

function renderAdminNoGuardDepartureConfig(config) {
  if (!els.adminNoGuardDepartureForm) return;
  const enabled = Boolean(config && config.enabled === true);
  els.adminNoGuardDepartureEnabled.checked = enabled;
  els.adminNoGuardDepartureState.textContent = enabled ? "ON · Aktif" : "OFF · Tidak aktif";
}

async function saveAdminNoGuardDepartureConfig(event) {
  event.preventDefault();
  if (!currentSession || currentSession.role !== "admin" || els.adminNoGuardDepartureSaveButton.disabled) return;
  const enabled = els.adminNoGuardDepartureEnabled.checked;
  els.adminNoGuardDepartureSaveButton.disabled = true;
  els.adminNoGuardDepartureSaveButton.textContent = "Menyimpan...";
  globalThis.setButtonLoadingVisualV220?.(els.adminNoGuardDepartureSaveButton, true);
  els.adminNoGuardDepartureMessage.textContent = "";
  els.adminNoGuardDepartureMessage.classList.remove("error");
  try {
    const config = await apiPost("updateNoGuardDepartureConfig", Object.assign(
      buildAdminCredentialPayloadV200(),
      { enabled: enabled }
    ));
    mockNoGuardDepartureEnabled = Boolean(config && config.enabled === true);
    renderAdminNoGuardDepartureConfig(config);
    els.adminNoGuardDepartureMessage.textContent = "Tetapan fallback berjaya disimpan.";
  } catch (error) {
    els.adminNoGuardDepartureMessage.textContent = cleanApiError(error.message || "Tetapan fallback gagal disimpan.");
    els.adminNoGuardDepartureMessage.classList.add("error");
  } finally {
    els.adminNoGuardDepartureSaveButton.disabled = false;
    els.adminNoGuardDepartureSaveButton.textContent = "Simpan Tetapan";
    globalThis.setButtonLoadingVisualV220?.(els.adminNoGuardDepartureSaveButton, false);
  }
}

async function loadAdminAnnouncementV1() {
  if (!currentSession || currentSession.role !== "admin" || !els.adminAnnouncementForm) return;
  els.adminAnnouncementMessage.textContent = "Memuatkan notis banner...";
  els.adminAnnouncementMessage.classList.remove("error");
  try {
    const config = await apiPost("getAnnouncementBannerAdmin", buildAdminCredentialPayloadV200());
    renderAdminAnnouncementV1(config);
    els.adminAnnouncementMessage.textContent = "";
  } catch (error) {
    els.adminAnnouncementMessage.textContent = "Notis banner gagal dimuatkan. Sila cuba lagi.";
    els.adminAnnouncementMessage.classList.add("error");
  }
}

function renderAdminAnnouncementV1(config) {
  if (!els.adminAnnouncementForm) return;
  els.adminAnnouncementText.value = String(config && config.text || "");
  els.adminAnnouncementActive.checked = Boolean(config && config.active);
  els.adminAnnouncementImportant.checked = Boolean(config && config.important);
  const status = config && config.active ? "Aktif" : "Tidak aktif";
  const priority = config && config.important ? "Penting" : "Normal";
  const updated = config && config.updated_at ? formatDisplayDateTime(config.updated_at) : "Belum pernah dikemas kini";
  const updatedBy = config && config.updated_by ? ` oleh ${config.updated_by}` : "";
  els.adminAnnouncementState.textContent = `${status} · ${priority} · ${updated}${updatedBy}`;
}

async function saveAdminAnnouncementV1(event) {
  event.preventDefault();
  if (!currentSession || currentSession.role !== "admin" || els.adminAnnouncementSaveButton.disabled) return;
  const text = els.adminAnnouncementText.value.trim();
  const active = els.adminAnnouncementActive.checked;
  if (active && !text) {
    els.adminAnnouncementMessage.textContent = "Teks pengumuman diperlukan apabila banner aktif.";
    els.adminAnnouncementMessage.classList.add("error");
    return;
  }
  els.adminAnnouncementSaveButton.disabled = true;
  els.adminAnnouncementSaveButton.textContent = "Menyimpan...";
  globalThis.setButtonLoadingVisualV220?.(els.adminAnnouncementSaveButton, true);
  els.adminAnnouncementMessage.textContent = "";
  els.adminAnnouncementMessage.classList.remove("error");
  try {
    const config = await apiPost("updateAnnouncementBanner", Object.assign(
      buildAdminCredentialPayloadV200(),
      { text, active, important: els.adminAnnouncementImportant.checked }
    ));
    renderAdminAnnouncementV1(config);
    renderAnnouncementBannerV1(config);
    els.adminAnnouncementMessage.textContent = "Notis banner berjaya disimpan.";
  } catch (error) {
    els.adminAnnouncementMessage.textContent = cleanApiError(error.message || "Notis banner gagal disimpan.");
    els.adminAnnouncementMessage.classList.add("error");
  } finally {
    els.adminAnnouncementSaveButton.disabled = false;
    els.adminAnnouncementSaveButton.textContent = "Simpan";
    globalThis.setButtonLoadingVisualV220?.(els.adminAnnouncementSaveButton, false);
  }
}

window.addEventListener("resize", updateAnnouncementTickerV1);

function setAdminSectionV200(section) {
  const allowed = ["trace", "monitoring", "statistics", "master", "students", "staff", "outing", "announcement"];
  const nextSection = allowed.indexOf(section) === -1 ? "monitoring" : section;
  activeAdminSectionV200 = nextSection;
  const map = [
    ["monitoring", els.adminMonitoringTab, els.adminMonitoringPanel],
    ["statistics", els.adminStatisticsButton, els.adminStatisticsPanel],
    ["trace", document.querySelector("#adminTraceTab"), document.querySelector("#adminTracePanel")],
    ["master", els.adminMasterTab, els.adminMasterPanel],
    ["students", els.adminStudentsTab, els.adminStudentManagementPanel],
    ["staff", els.adminStaffTab, els.adminStaffPanel],
    ["outing", els.adminOutingTab, els.adminOutingSettingsPanel],
    ["announcement", els.adminAnnouncementTab, els.adminAnnouncementPanel]
  ];
  map.forEach(([name, tab, panel]) => {
    if (tab) { tab.classList.toggle("active", name === nextSection); tab.setAttribute("aria-selected", String(name === nextSection)); }
    if (panel) panel.hidden = name !== nextSection;
  });
  if (nextSection === "monitoring" && !adminMonitoringV210) loadAdminMonitoringV210();
  if (nextSection === "trace") loadAdminTraceStudents();
  if (nextSection === "master") {
    if (!adminMasterV210.records.length) loadAdminMasterV210(1);
    if (!adminOutingTypes.length) loadAdminOutingTypesV200();
  }
  if (nextSection === "students") {
    if (!adminStudentsV200.length) loadAdminStudentsV200();
    if (!adminStudentConfigLoadedV240) loadAdminStudentConfigV240();
  }
  if (nextSection === "staff" && !adminStaffV210.length) loadAdminStaffV210();
  if (nextSection === "outing") {
    if (!adminOutingTypes.length) loadAdminOutingTypesV200();
    loadAdminNoGuardDepartureConfig();
  }
  if (nextSection === "announcement") loadAdminAnnouncementV1();
}

// 14 Dis 2026: Admin tutup rekod KELUAR (cth pelajar dibuang) -> status DITUTUP_ADMIN.
function adminCloseRequestButtonV247(record) {
  const requestId = String(record && record.request_id || "").trim();
  if (!requestId) return "";
  return `<div class="admin-close-request-row"><button class="danger-action compact-action" type="button" data-admin-close-request="${escapeHtml(requestId)}" data-admin-close-name="${escapeHtml(record.nama || "")}">Tutup Rekod</button></div>`;
}

let adminCloseRequestInFlightV247 = false;

async function handleAdminCloseRequestV247(event) {
  const button = event.target.closest("[data-admin-close-request]");
  if (!button || adminCloseRequestInFlightV247) return;
  if (!currentSession || currentSession.role !== "admin") return;
  const requestId = button.dataset.adminCloseRequest;
  const name = button.dataset.adminCloseName || "pelajar ini";
  const reason = await promptDialogV247(
    `TUTUP REKOD\nTutup rekod KELUAR ${name}?\nGuna untuk pelajar yang tidak akan kembali (cth dibuang / tarik diri). Rekod sejarah dikekalkan.\n\nSebab (wajib, 5-300 aksara):`,
    "",
    { tone: "red", okText: "Tutup Rekod" }
  );
  if (reason === null || reason === undefined) return;
  const trimmed = String(reason).trim();
  if (trimmed.length < 5 || trimmed.length > 300) {
    els.adminMonitoringMessage.textContent = "Sebab tutup rekod mesti 5 hingga 300 aksara.";
    els.adminMonitoringMessage.classList.add("error");
    return;
  }
  adminCloseRequestInFlightV247 = true;
  button.disabled = true;
  els.adminMonitoringMessage.textContent = "Menutup rekod...";
  els.adminMonitoringMessage.classList.remove("error");
  try {
    await apiPost("closeRequestByAdmin", Object.assign(buildAdminCredentialPayloadV200(), { request_id: requestId, sebab: trimmed }));
    els.adminMonitoringMessage.textContent = `Rekod ${name} telah ditutup.`;
    await loadAdminMonitoringV210();
  } catch (error) {
    els.adminMonitoringMessage.textContent = error.message || "Rekod gagal ditutup.";
    els.adminMonitoringMessage.classList.add("error");
    button.disabled = false;
  } finally {
    adminCloseRequestInFlightV247 = false;
  }
}

async function loadAdminMonitoringV210() {
  if (!currentSession || currentSession.role !== "admin") return;
  const sessionAtRequest = currentSession;
  const hadMonitoring = Boolean(adminMonitoringV210);
  const hadRoster = Boolean(staffCurrentHostelRosterV240);
  els.adminMonitoringRefreshButton.disabled = true;
  globalThis.setButtonLoadingVisualV220?.(els.adminMonitoringRefreshButton, true);
  els.adminMonitoringMessage.textContent = "Memuatkan pemantauan semasa...";
  els.adminMonitoringMessage.classList.remove("error");
  if (!hadMonitoring) {
    els.adminMonitoringList.innerHTML = '<div class="empty-state">Memuatkan rekod...</div>';
    if (els.adminActionQueue) els.adminActionQueue.innerHTML = '<div class="empty-state">Menyusun keutamaan operasi...</div>';
  }
  setAdminCurrentHostelStatusV19(hadRoster ? "Mengemas kini senarai penghuni..." : "Memuatkan senarai penghuni...", false);
  try {
    const [monitoringResult, rosterResult] = await Promise.allSettled([
      apiPost("getAdminMonitoring", buildAdminCredentialPayloadV200()),
      apiPost("getCurrentHostelRoster", buildCurrentHostelRosterAccessPayloadV240())
    ]);
    if (currentSession !== sessionAtRequest || currentSession.role !== "admin") return;

    if (monitoringResult.status === "fulfilled") {
      adminMonitoringV210 = monitoringResult.value;
      els.adminMonitoringMessage.textContent = "";
      els.adminMonitoringMessage.classList.remove("error");
      els.adminMonitoringUpdated.textContent = `Terakhir dikemas kini: ${formatDisplayDateTime(adminMonitoringV210.generated_at)}`;
      renderAdminMonitoringV210();
      loadProfilePhotoThumbnailsForStudents((adminMonitoringV210.records || []).map((record) => record.student_id));
    } else {
      els.adminMonitoringMessage.textContent = hadMonitoring
        ? "Refresh pemantauan gagal. Data terakhir masih dipaparkan."
        : "Pemantauan gagal dimuatkan.";
      els.adminMonitoringMessage.classList.add("error");
      if (!hadMonitoring) {
        els.adminMonitoringList.innerHTML = '<div class="empty-state"><button class="secondary-action" type="button" onclick="loadAdminMonitoringV210()">Cuba Lagi</button></div>';
        if (els.adminActionQueue) els.adminActionQueue.innerHTML = '<div class="empty-state">Queue tindakan tidak tersedia.</div>';
      }
    }

    if (rosterResult.status === "fulfilled") {
      staffCurrentHostelRosterV240 = rosterResult.value;
      renderStaffCurrentHostelRosterV240();
      setAdminCurrentHostelStatusV19("", false);
    } else {
      showAdminCurrentHostelFailureV19(hadRoster);
    }
  } finally {
    els.adminMonitoringRefreshButton.disabled = false;
    globalThis.setButtonLoadingVisualV220?.(els.adminMonitoringRefreshButton, false);
  }
}

function setAdminCurrentHostelStatusV19(message, isError) {
  if (!els.adminCurrentHostelStatus) return;
  els.adminCurrentHostelStatus.textContent = message || "";
  els.adminCurrentHostelStatus.classList.toggle("error", Boolean(isError));
}

function showAdminCurrentHostelFailureV19(hasLastGoodRoster) {
  setAdminCurrentHostelStatusV19(
    hasLastGoodRoster
      ? "Refresh senarai penghuni gagal. Data terakhir masih dipaparkan."
      : "Senarai penghuni gagal dimuatkan.",
    true
  );
  if (!hasLastGoodRoster && els.adminCurrentHostelRoster) {
    els.adminCurrentHostelRoster.innerHTML = emptyState("Senarai penghuni gagal dimuatkan. Sila cuba Refresh.");
  }
}

function adminMonitoringStatusLabelV210(status, record) {
  if (String(status || "").trim().toUpperCase() === "DILULUSKAN_WARDEN" && record) {
    return approvalStatusLabel(record);
  }
  const labels = {
    MENUNGGU_KELULUSAN: "Menunggu Kelulusan",
    DILULUSKAN_WARDEN: "Diluluskan",
    KELUAR: "Sedang Keluar",
    SELESAI: "Selesai",
    DITOLAK_WARDEN: "Ditolak",
    DIBATALKAN_PELAJAR: "Dibatalkan oleh Pelajar",
    DITUTUP_ADMIN: "Ditutup Admin"
  };
  return labels[String(status || "").trim().toUpperCase()] || String(status || "-");
}

function formatAdminExpectedReturnV210(record) {
  const row = record || {};
  if (row.expected_return_at) return formatDisplayDateTime(row.expected_return_at);
  const dateText = formatDisplayDate(row.tarikh_balik);
  const timeText = formatExpectedReturnTime(row.masa_balik_dijangka);
  return dateText === "-" || timeText === "-" ? "-" : `${dateText}, ${timeText}`;
}

function formatAdminMonitoringRequestV210(record) {
  const row = record || {};
  return row.masa_mohon ? formatDisplayDateTime(row.masa_mohon) : formatDisplayDate(row.tarikh);
}

function getAdminOperationalUrgencyV240(record) {
  const urgency = record && record.operational_urgency;
  if (!urgency || typeof urgency !== "object" || Array.isArray(urgency)) return null;
  const allowedStates = ["NORMAL", "DUE_SOON", "LATE", "CRITICAL", "ACTION_REQUIRED"];
  const suppliedState = String(urgency.state || "").trim().toUpperCase();
  const state = urgency.applicable !== false && urgency.timing_valid !== false && allowedStates.indexOf(suppliedState) !== -1
    ? suppliedState
    : null;
  const numericOrNull = (value) => value === null || value === undefined || value === "" || !Number.isFinite(Number(value))
    ? null
    : Number(value);
  return {
    state: state,
    severity_rank: numericOrNull(urgency.severity_rank) || 0,
    expected_return_at: urgency.expected_return_at || null,
    minutes_to_due: numericOrNull(urgency.minutes_to_due),
    minutes_late: numericOrNull(urgency.minutes_late),
    needs_review: urgency.needs_review === true,
    next_action_code: String(urgency.next_action_code || "").trim().toUpperCase()
  };
}

function isAdminActiveOperationalRecordV240(record) {
  return ["MENUNGGU_KELULUSAN", "DILULUSKAN_WARDEN", "KELUAR"]
    .indexOf(String(record && record.status || "").trim().toUpperCase()) !== -1;
}

function isAdminPendingEmergencyV240(record) {
  return String(record && record.status || "").trim().toUpperCase() === "MENUNGGU_KELULUSAN" &&
    String(record && record.jenis_permohonan || "").trim().toUpperCase() === "KECEMASAN";
}

function getAdminOperationalRequestTimeV240(record) {
  const parsed = parseFlexibleDate(record && (record.masa_mohon || record.requestedAt || record.tarikh));
  return parsed && !Number.isNaN(parsed.getTime()) ? parsed.getTime() : null;
}

function getAdminActionKindV240(record) {
  const status = String(record && record.status || "").trim().toUpperCase();
  const urgency = getAdminOperationalUrgencyV240(record);
  if (status === "KELUAR" && urgency && urgency.state === "ACTION_REQUIRED") return "action_required";
  if (status === "KELUAR" && urgency && urgency.state === "CRITICAL") return "critical";
  if (isAdminActiveOperationalRecordV240(record) && urgency && urgency.needs_review) return "needs_review";
  if (isAdminPendingEmergencyV240(record)) return "pending_emergency";
  return "";
}

function getAdminOperationalIntelligenceV240(records) {
  const rows = Array.isArray(records) ? records : [];
  const kpis = {
    pending: 0,
    approved: 0,
    out: 0,
    due_soon: 0,
    late: 0,
    critical: 0,
    action_required: 0,
    needs_review: 0,
    pending_emergency: 0
  };
  const priority = { action_required: 0, critical: 1, needs_review: 2, pending_emergency: 3 };
  const queue = [];

  rows.forEach((record, index) => {
    const status = String(record && record.status || "").trim().toUpperCase();
    const urgency = getAdminOperationalUrgencyV240(record);
    if (status === "MENUNGGU_KELULUSAN") kpis.pending += 1;
    if (status === "DILULUSKAN_WARDEN") kpis.approved += 1;
    if (status === "KELUAR") {
      kpis.out += 1;
      if (urgency && urgency.state === "DUE_SOON") kpis.due_soon += 1;
      if (urgency && urgency.state === "LATE") kpis.late += 1;
      if (urgency && urgency.state === "CRITICAL") kpis.critical += 1;
      if (urgency && urgency.state === "ACTION_REQUIRED") kpis.action_required += 1;
    }
    if (isAdminActiveOperationalRecordV240(record) && urgency && urgency.needs_review) kpis.needs_review += 1;
    if (isAdminPendingEmergencyV240(record)) kpis.pending_emergency += 1;

    const kind = getAdminActionKindV240(record);
    if (!kind) return;
    queue.push({
      record: record,
      kind: kind,
      priority: priority[kind],
      minutes_late: urgency && urgency.minutes_late !== null ? urgency.minutes_late : -1,
      requested_at: getAdminOperationalRequestTimeV240(record),
      stable_id: String(record.request_id || record.student_id || record.no_matrik || record.nama || "").trim().toUpperCase(),
      source_index: index
    });
  });

  queue.sort((left, right) => {
    if (left.priority !== right.priority) return left.priority - right.priority;
    if ((left.kind === "action_required" || left.kind === "critical") && left.minutes_late !== right.minutes_late) {
      return right.minutes_late - left.minutes_late;
    }
    if (left.requested_at !== null && right.requested_at !== null && left.requested_at !== right.requested_at) {
      return left.requested_at - right.requested_at;
    }
    if (left.requested_at !== null && right.requested_at === null) return -1;
    if (left.requested_at === null && right.requested_at !== null) return 1;
    const idOrder = left.stable_id.localeCompare(right.stable_id);
    return idOrder || left.source_index - right.source_index;
  });

  return { kpis: kpis, queue: queue };
}

function getAdminUrgencyLabelV240(urgency) {
  if (urgency && urgency.needs_review) return "Semak Data Masa";
  const labels = {
    NORMAL: "Normal",
    DUE_SOON: "Hampir Waktu Pulang",
    LATE: "Lewat",
    CRITICAL: "Kritikal",
    ACTION_REQUIRED: "Tindakan Segera"
  };
  return urgency && labels[urgency.state] ? labels[urgency.state] : "";
}

function formatAdminUrgencyDurationV240(minutes) {
  const total = Math.max(0, Math.floor(Number(minutes) || 0));
  const hours = Math.floor(total / 60);
  const remainder = total % 60;
  if (!hours) return `${remainder} minit`;
  return remainder ? `${hours} jam ${remainder} minit` : `${hours} jam`;
}

function adminNextActionMessageV240(kind) {
  const messages = {
    action_required: "Sila hubungi Warden/HEP dan sahkan status pelajar.",
    critical: "Perlu susulan segera.",
    needs_review: "Semak tarikh/masa pulang rekod ini.",
    pending_emergency: "Permohonan kecemasan masih menunggu tindakan Warden."
  };
  return messages[kind] || "Semak rekod operasi ini.";
}

function renderAdminActionCardV240(item) {
  const record = item && item.record || {};
  const urgency = getAdminOperationalUrgencyV240(record);
  const labels = {
    action_required: "Tindakan Segera",
    critical: "Kritikal",
    needs_review: "Semak Data Masa",
    pending_emergency: "Kecemasan Menunggu"
  };
  const expectedReturn = urgency && urgency.expected_return_at
    ? formatDisplayDateTime(urgency.expected_return_at)
    : formatAdminExpectedReturnV210(record);
  const lateFact = (item.kind === "action_required" || item.kind === "critical") && urgency && urgency.minutes_late !== null
    ? `<div><dt>Lewat</dt><dd>${escapeHtml(formatAdminUrgencyDurationV240(urgency.minutes_late))}</dd></div>`
    : "";
  const expectedFact = item.kind === "action_required" || item.kind === "critical"
    ? `<div><dt>Sepatutnya pulang</dt><dd>${escapeHtml(expectedReturn)}</dd></div>`
    : "";
  const requestedFact = item.kind === "pending_emergency"
    ? `<div><dt>Dimohon</dt><dd>${escapeHtml(formatAdminMonitoringRequestV210(record))}</dd></div>`
    : "";
  const reviewText = item.kind === "needs_review"
    ? '<p class="admin-action-review-copy">Sistem tidak dapat menentukan waktu pulang dengan tepat.</p>'
    : "";
  const typeLabel = typeof requestTypeLabel === "function"
    ? requestTypeLabel(record.jenis_permohonan)
    : String(record.jenis_permohonan || "-");
  return `<article class="admin-action-card admin-action-${item.kind.replace(/_/g, "-")}">
    <header><span class="admin-action-label">${escapeHtml(labels[item.kind] || "Perlu Tindakan")}</span><strong>${escapeHtml(record.nama || "-")}</strong></header>
    <p class="admin-action-identity">${escapeHtml(record.no_matrik || record.student_id || "-")} · ${escapeHtml(typeLabel)}</p>
    <span class="status-badge admin-action-lifecycle">${escapeHtml(adminMonitoringStatusLabelV210(record.status, record))}</span>
    ${reviewText}
    ${(expectedFact || lateFact || requestedFact) ? `<dl class="admin-action-facts">${expectedFact}${lateFact}${requestedFact}</dl>` : ""}
    <p class="admin-action-guidance">${escapeHtml(adminNextActionMessageV240(item.kind))}</p>
    ${String(record.status || "").trim().toUpperCase() === "KELUAR" && typeof adminCloseRequestButtonV247 === "function" ? adminCloseRequestButtonV247(record) : ""}
  </article>`;
}

function renderAdminActionQueueV240(queue) {
  if (!els.adminActionQueue) return;
  const items = Array.isArray(queue) ? queue : [];
  els.adminActionQueue.innerHTML = items.length
    ? `<div class="admin-action-grid">${items.map(renderAdminActionCardV240).join("")}</div>`
    : '<div class="empty-state admin-action-empty">Tiada rekod yang memerlukan tindakan segera.</div>';
}

function matchesAdminMonitoringFilterV240(record, filter) {
  const status = String(record && record.status || "").trim().toUpperCase();
  const urgency = getAdminOperationalUrgencyV240(record);
  if (filter === "all") return true;
  if (filter === "pending") return status === "MENUNGGU_KELULUSAN";
  if (filter === "approved") return status === "DILULUSKAN_WARDEN";
  if (filter === "out" || filter === "not_returned") return status === "KELUAR";
  if (filter === "due_soon") return status === "KELUAR" && urgency && urgency.state === "DUE_SOON";
  if (filter === "late") return status === "KELUAR" && urgency && urgency.state === "LATE";
  if (filter === "critical") return status === "KELUAR" && urgency && urgency.state === "CRITICAL";
  if (filter === "action_required") return status === "KELUAR" && urgency && urgency.state === "ACTION_REQUIRED";
  if (filter === "needs_review") return isAdminActiveOperationalRecordV240(record) && urgency && urgency.needs_review;
  if (filter === "pending_emergency" || filter === "emergency") return isAdminPendingEmergencyV240(record);
  return true;
}

function renderAdminMonitoringV210(options) {
  if (!adminMonitoringV210) return;
  const renderOptions = options || {};
  const intelligence = getAdminOperationalIntelligenceV240(adminMonitoringV210.records || []);
  const kpis = intelligence.kpis;
  const cards = [
    ["pending", "Menunggu Kelulusan", kpis.pending], ["approved", "Diluluskan / Menunggu Keluar", kpis.approved],
    ["out", "Sedang Di Luar", kpis.out], ["due_soon", "Hampir Waktu Pulang", kpis.due_soon],
    ["late", "Lewat", kpis.late], ["critical", "Kritikal", kpis.critical],
    ["action_required", "Tindakan Segera", kpis.action_required], ["needs_review", "Perlu Semak Masa", kpis.needs_review],
    ["pending_emergency", "Kecemasan Menunggu", kpis.pending_emergency]
  ];
  if (renderOptions.recordsOnly !== true) {
    els.adminMonitoringKpis.innerHTML = cards.map(([key, label, count]) => `<button type="button" class="admin-kpi-card admin-ops-kpi admin-ops-kpi-${key.replace(/_/g, "-")} ${(key === "late" || key === "critical" || key === "action_required") ? "is-late" : ""} ${adminMonitoringFilterV210 === key ? "active" : ""}" data-monitor-filter="${key}"><strong data-rolling-number="${Number(count || 0)}" data-rolling-key="${key}">${Number(count || 0)}</strong><span>${escapeHtml(label)}</span></button>`).join("");
    animateRollingNumbers(els.adminMonitoringKpis, "admin-monitoring");
  }
  globalThis.renderStaffCurrentHostelRosterV240?.();
  renderAdminActionQueueV240(intelligence.queue);
  const rows = (adminMonitoringV210.records || []).filter((row) => matchesAdminMonitoringFilterV240(row, adminMonitoringFilterV210));
  els.adminMonitoringList.innerHTML = rows.length ? rows.map((row) => {
    const isOut = row.status === "KELUAR";
    const urgency = getAdminOperationalUrgencyV240(row);
    const urgencyLabel = isOut ? getAdminUrgencyLabelV240(urgency) : "";
    const urgentStyle = urgency && (urgency.state === "LATE" || urgency.state === "CRITICAL" || urgency.state === "ACTION_REQUIRED");
    return `<article class="admin-ops-card ${urgentStyle ? "is-late" : ""}">
      <header class="admin-ops-card-heading">
        ${profilePhotoMarkup(row.student_id, row.nama, "profile-photo-thumbnail admin-monitoring-thumbnail", [row.kelas, row.no_matrik || row.student_id].filter(Boolean).join(" · "))}
        <div class="admin-ops-identity-copy">
          <h4>${escapeHtml(row.nama || "-")}</h4>
          <div class="admin-ops-summary">
            <span>${escapeHtml(row.kelas || "-")} · ${escapeHtml(typeof requestTypeLabel === "function" ? requestTypeLabel(row.jenis_permohonan) : (REQUEST_TYPE_LABEL[row.jenis_permohonan] || row.jenis_permohonan))}</span>
            <span class="status-badge admin-ops-status ${isOut ? "is-out" : ""}">${escapeHtml(adminMonitoringStatusLabelV210(row.status, row))}</span>
          </div>
        </div>
      </header>
      ${urgencyLabel ? `<div class="admin-ops-urgency admin-ops-urgency-${String(urgency && urgency.state || "review").toLowerCase().replace(/_/g, "-")}" role="status">${escapeHtml(urgencyLabel)}</div>` : ""}
      <dl class="admin-ops-meta">
        <div><dt>Mohon</dt><dd>${escapeHtml(formatAdminMonitoringRequestV210(row))}</dd></div>
        <div><dt>Keluar</dt><dd>${escapeHtml(row.masa_keluar ? formatDisplayDateTime(row.masa_keluar) : "-")}</dd></div>
        <div><dt>Jangka Pulang</dt><dd>${escapeHtml(formatAdminExpectedReturnV210(row))}</dd></div>
        ${typeof locationPinLinkHtmlV249 === "function" && locationPinLinkHtmlV249(row) ? `<div><dt>Pin Lokasi</dt><dd>${locationPinLinkHtmlV249(row)}</dd></div>` : ""}
      </dl>
      ${isOut && typeof adminCloseRequestButtonV247 === "function" ? adminCloseRequestButtonV247(row) : ""}
    </article>`;
  }).join("") : '<div class="empty-state">Tiada rekod untuk kategori ini.</div>';
}

async function loadAdminMasterV210(page) {
  if (!currentSession || currentSession.role !== "admin" || page < 1) return;
  const payload = Object.assign(buildAdminCredentialPayloadV200(), {
    search: els.adminMasterSearch.value.trim(), month: els.adminMasterMonth.value, year: els.adminMasterYear.value,
    kelas: els.adminMasterClass.value, jenis_permohonan: els.adminMasterType.value, status: els.adminMasterStatus.value,
    page: page, page_size: 50
  });
  els.adminMasterRefreshButton.disabled = true;
  globalThis.setButtonLoadingVisualV220?.(els.adminMasterRefreshButton, true);
  els.adminMasterMessage.textContent = "Mencari rekod...";
  try {
    adminMasterV210 = await apiPost("searchAdminMasterRecords", payload);
    renderAdminMasterV210();
    els.adminMasterMessage.textContent = `${adminMasterV210.total || 0} rekod ditemui.`;
  } catch (error) {
    els.adminMasterBody.innerHTML = '<tr><td colspan="9">Rekod gagal dimuatkan. Cuba lagi.</td></tr>';
    els.adminMasterMessage.textContent = "Carian rekod gagal.";
    els.adminMasterMessage.classList.add("error");
  } finally { els.adminMasterRefreshButton.disabled = false; globalThis.setButtonLoadingVisualV220?.(els.adminMasterRefreshButton, false); }
}

function renderAdminMasterV210() {
  const rows = adminMasterV210.records || [];
  els.adminMasterBody.innerHTML = rows.length ? rows.map((row) => {
    const id = String(row.request_id || "").replace(/[^a-zA-Z0-9_-]/g, "_");
    const typeLabel = typeof requestTypeLabel === "function"
      ? requestTypeLabel(row.jenis_permohonan)
      : (REQUEST_TYPE_LABEL[row.jenis_permohonan] || row.jenis_permohonan);
    return `<tr><td><strong>${escapeHtml(row.nama)}</strong><small>${escapeHtml(row.no_matrik || row.student_id || "")}</small></td><td>${escapeHtml(row.kelas)}</td><td>${escapeHtml(typeLabel)}</td><td>${escapeHtml(formatDisplayDate(row.tarikh || row.masa_mohon))}</td><td>${escapeHtml(row.masa_keluar ? formatDisplayDateTime(row.masa_keluar) : "-")}</td><td>${escapeHtml(row.masa_masuk ? formatDisplayDateTime(row.masa_masuk) : "-")}</td><td>${escapeHtml(adminMonitoringStatusLabelV210(row.status, row))}</td><td>${escapeHtml(row.duration || "-")}</td><td><button class="secondary-action compact-action" type="button" data-master-details="${id}">Lihat Butiran</button></td></tr><tr class="admin-master-details" id="admin-master-details-${id}" hidden><td colspan="9"><strong>${escapeHtml(row.request_id)}</strong> · Tujuan: ${escapeHtml(row.tujuan || "-")} · Lokasi: ${escapeHtml(row.lokasi || "-")} · Kenderaan: ${escapeHtml([row.jenis_kenderaan, row.butiran_kenderaan].filter(Boolean).join(" / ") || "-")} · ${escapeHtml(approvalActorLabel(row))}: ${escapeHtml(row.warden_approve_by || "-")} · Keluar oleh: ${escapeHtml(row.guard_keluar_by || "-")} · Masuk oleh: ${escapeHtml(row.guard_masuk_by || "-")}${row.sebab_batal_pelajar ? ` · Sebab: ${escapeHtml(row.sebab_batal_pelajar)}` : ""}${row.sebab_tutup_admin ? ` · Ditutup oleh ${escapeHtml(row.ditutup_oleh || "Admin")}: ${escapeHtml(row.sebab_tutup_admin)}` : ""}${typeof locationPinLinkHtmlV249 === "function" && locationPinLinkHtmlV249(row) ? ` · ${locationPinLinkHtmlV249(row)}` : ""}</td></tr>`;
  }).join("") : '<tr><td colspan="9">Tiada rekod sepadan.</td></tr>';
  els.adminMasterPage.textContent = `Halaman ${adminMasterV210.page || 1} daripada ${adminMasterV210.total_pages || 1}`;
  els.adminMasterPrev.disabled = (adminMasterV210.page || 1) <= 1;
  els.adminMasterNext.disabled = (adminMasterV210.page || 1) >= (adminMasterV210.total_pages || 1);
}

async function loadAdminStaffV210() {
  if (!currentSession || currentSession.role !== "admin") return;
  els.adminStaffRefreshButton.disabled = true;
  globalThis.setButtonLoadingVisualV220?.(els.adminStaffRefreshButton, true);
  els.adminStaffMessage.textContent = "Memuatkan staff...";
  try { adminStaffV210 = await apiPost("getAdminStaff", buildAdminCredentialPayloadV200()); els.adminStaffMessage.textContent = ""; renderAdminStaffV210(); }
  catch (error) { adminStaffV210 = []; els.adminStaffMessage.textContent = "Senarai staff gagal dimuatkan."; els.adminStaffMessage.classList.add("error"); els.adminStaffList.innerHTML = '<div class="empty-state">Tekan Refresh untuk cuba lagi.</div>'; }
  finally { els.adminStaffRefreshButton.disabled = false; globalThis.setButtonLoadingVisualV220?.(els.adminStaffRefreshButton, false); }
}

function renderAdminStaffV210() {
  const query = String(els.adminStaffSearch.value || "").toLowerCase();
  const rows = adminStaffV210.filter((staff) => !query || [staff.staff_id, staff.nama, staff.role].some((value) => String(value || "").toLowerCase().includes(query)));
  els.adminStaffList.innerHTML = rows.length ? rows.map((staff) => { const active = String(staff.status).toLowerCase() === "aktif"; return `<article class="admin-staff-card ${active ? "" : "is-inactive"}"><div><span class="clay-status-badge ${active ? "is-active" : "is-inactive"}">${active ? "Aktif" : "Tidak Aktif"}</span><h4>${escapeHtml(staff.nama)}</h4><p>${escapeHtml(staff.staff_id)} · ${escapeHtml(staff.role)} · PIN ${staff.pin_configured ? "ditetapkan" : "belum ditetapkan"}</p></div><div class="admin-student-actions"><button class="secondary-action" type="button" data-staff-edit="${escapeHtml(staff.role)}:${escapeHtml(staff.staff_id)}">Edit / Reset PIN</button><button class="${active ? "danger-action" : "success-action"}" type="button" data-staff-toggle="${escapeHtml(staff.role)}:${escapeHtml(staff.staff_id)}" data-next-active="${!active}">${active ? "Nyahaktif" : "Aktifkan"}</button></div></article>`; }).join("") : '<div class="empty-state">Tiada staff sepadan.</div>';
}

function openAdminStaffEditorV210(staff) {
  adminEditingStaffV210 = staff || null; els.adminStaffForm.reset();
  els.adminStaffEditorTitle.textContent = staff ? "Edit Staff / Reset PIN" : "Tambah Staff";
  els.adminStaffId.value = staff ? staff.staff_id : ""; els.adminStaffId.readOnly = Boolean(staff);
  els.adminStaffRole.value = staff ? staff.role : "WARDEN"; els.adminStaffRole.disabled = Boolean(staff);
  els.adminStaffName.value = staff ? staff.nama : ""; els.adminStaffEmail.value = staff ? staff.email : ""; els.adminStaffPhone.value = staff ? staff.no_tel : "";
  els.adminStaffStatus.value = staff ? staff.status : "Aktif"; els.adminStaffNote.value = staff ? staff.catatan : ""; els.adminStaffPin.required = !staff;
  els.adminStaffPinHint.textContent = staff ? "(biarkan kosong jika tidak mahu reset)" : "(wajib untuk staff baharu)";
  els.adminStaffEditor.hidden = false; els.adminStaffName.focus();
}

function closeAdminStaffEditorV210() { adminEditingStaffV210 = null; els.adminStaffForm.reset(); els.adminStaffEditor.hidden = true; els.adminStaffRole.disabled = false; els.adminStaffId.readOnly = false; els.adminStaffEditorMessage.textContent = ""; }

async function saveAdminStaffV210(event) {
  event.preventDefault();
  if (els.adminStaffSaveButton.disabled) return;
  const staff = { staff_id: els.adminStaffId.value.trim(), role: els.adminStaffRole.value, nama: els.adminStaffName.value.trim(), email: els.adminStaffEmail.value.trim(), no_tel: els.adminStaffPhone.value.trim(), pin: els.adminStaffPin.value.trim(), status: els.adminStaffStatus.value, catatan: els.adminStaffNote.value.trim() };
  if (!await confirmDialogV247(`Sahkan simpan staff ${staff.nama}?`)) return;
  els.adminStaffSaveButton.disabled = true; globalThis.setButtonLoadingVisualV220?.(els.adminStaffSaveButton, true); els.adminStaffEditorMessage.textContent = "Menyimpan...";
  try { const action = adminEditingStaffV210 ? "updateStaff" : "createStaff"; await apiPost(action, Object.assign(buildAdminCredentialPayloadV200(), { role: staff.role, staff_id: staff.staff_id, staff })); closeAdminStaffEditorV210(); await loadAdminStaffV210(); els.adminStaffMessage.textContent = "Staff berjaya disimpan."; }
  catch (error) { els.adminStaffEditorMessage.textContent = error.message || "Staff gagal disimpan."; els.adminStaffEditorMessage.classList.add("error"); }
  finally { els.adminStaffSaveButton.disabled = false; globalThis.setButtonLoadingVisualV220?.(els.adminStaffSaveButton, false); }
}

async function handleAdminStaffActionV210(event) {
  const edit = event.target.closest("[data-staff-edit]"); const toggle = event.target.closest("[data-staff-toggle]");
  const token = edit ? edit.dataset.staffEdit : toggle ? toggle.dataset.staffToggle : ""; if (!token) return;
  const separator = token.indexOf(":"); const role = token.slice(0, separator); const staffId = token.slice(separator + 1);
  const staff = adminStaffV210.find((item) => item.role === role && item.staff_id === staffId); if (!staff) return;
  if (edit) { openAdminStaffEditorV210(staff); return; }
  const active = toggle.dataset.nextActive === "true"; if (!await confirmDialogV247(`Sahkan ${active ? "aktifkan" : "nyahaktifkan"} ${staff.nama}?`)) return;
  toggle.disabled = true; apiPost("toggleStaffStatus", Object.assign(buildAdminCredentialPayloadV200(), { role, staff_id: staffId, active })).then(loadAdminStaffV210).catch((error) => { els.adminStaffMessage.textContent = error.message || "Status staff gagal dikemas kini."; els.adminStaffMessage.classList.add("error"); }).finally(() => { toggle.disabled = false; });
}

function normalizeAdminStudentV200(student) {
  const item = student || {};
  return {
    student_id: String(item.student_id || "").trim(),
    no_matrik: String(item.no_matrik || "").trim(),
    nama: String(item.nama || "").trim(),
    email: String(item.email || "").trim(),
    no_tel: String(item.no_tel || "").trim(),
    kelas: String(item.kelas || "").trim().toUpperCase(),
    institution_code: String(item.institution_code || "").trim().toUpperCase(),
    jantina: String(item.jantina || "").trim(),
    status: String(item.status || "").trim().toUpperCase(),
    catatan: String(item.catatan || "").trim(),
    has_profile_photo: Boolean(item.has_profile_photo),
    photo_updated_at: item.photo_updated_at || ""
  };
}

function normalizeAdminStudentGroupV240(item) {
  return {
    group_code: String(item && item.group_code || "").trim().toUpperCase(),
    display_name: String(item && item.display_name || "").trim(),
    institution_required: item && item.institution_required === true,
    active: item && item.active === true,
    sort_order: Number(item && item.sort_order || 0),
    config_version: Number(item && item.config_version || 0)
  };
}

function normalizeAdminLiInstitutionV240(item) {
  return {
    institution_code: String(item && item.institution_code || "").trim().toUpperCase(),
    display_name: String(item && item.display_name || "").trim(),
    active: item && item.active === true,
    sort_order: Number(item && item.sort_order || 0),
    config_version: Number(item && item.config_version || 0)
  };
}

function setAdminStudentSubtabV240(tabName) {
  const allowed = ["students", "groups", "institutions"];
  activeAdminStudentSubtabV240 = allowed.includes(tabName) ? tabName : "students";
  [
    ["students", els.adminStudentPeopleSubtab, els.adminStudentPeoplePanel],
    ["groups", els.adminStudentGroupsSubtab, els.adminStudentGroupsPanel],
    ["institutions", els.adminLiInstitutionsSubtab, els.adminLiInstitutionsPanel]
  ].forEach(([name, tab, panel]) => {
    if (tab) {
      tab.classList.toggle("active", name === activeAdminStudentSubtabV240);
      tab.setAttribute("aria-selected", String(name === activeAdminStudentSubtabV240));
    }
    if (panel) panel.hidden = name !== activeAdminStudentSubtabV240;
  });
  if (!adminStudentConfigLoadedV240 && activeAdminStudentSubtabV240 !== "students") loadAdminStudentConfigV240();
}

async function loadAdminStudentConfigV240() {
  if (!currentSession || currentSession.role !== "admin") return;
  setAdminStudentConfigBusyV240(true);
  const credential = buildAdminCredentialPayloadV200();
  const results = await Promise.allSettled([
    apiPost("getAdminStudentGroups", credential),
    apiPost("getAdminLiInstitutions", credential)
  ]);
  adminStudentGroupsV240 = results[0].status === "fulfilled"
    ? (Array.isArray(results[0].value) ? results[0].value : []).map(normalizeAdminStudentGroupV240)
    : [];
  adminLiInstitutionsV240 = results[1].status === "fulfilled"
    ? (Array.isArray(results[1].value) ? results[1].value : []).map(normalizeAdminLiInstitutionV240)
    : [];
  adminStudentConfigLoadedV240 = true;
  renderAdminStudentGroupListV240();
  renderAdminLiInstitutionListV240();
  renderAdminStudentGroupOptionsV240();
  setStudentConfigMessageV240(els.adminStudentGroupsMessage, results[0].status === "rejected" ? "Konfigurasi kumpulan belum tersedia." : "", results[0].status === "rejected");
  setStudentConfigMessageV240(els.adminLiInstitutionsMessage, results[1].status === "rejected" ? "Konfigurasi institusi belum tersedia." : "", results[1].status === "rejected");
  setAdminStudentConfigBusyV240(false);
}

function setAdminStudentConfigBusyV240(busy) {
  [els.adminStudentGroupsRefreshButton, els.adminLiInstitutionsRefreshButton, els.adminAddStudentGroupButton, els.adminAddLiInstitutionButton]
    .forEach((button) => { if (button) button.disabled = Boolean(busy); });
}

function renderAdminStudentReadinessV240(readiness) {
  if (!els.adminStudentConfigStatus) return;
  const operationalState = String(readiness && readiness.operational_state || "SETUP_REQUIRED");
  const state = operationalState === "READY_FOR_DYNAMIC_LOGIN"
    ? "active"
    : (operationalState === "MIGRATION_REQUIRED" ? "legacy" : "issue");
  const labels = {
    LEGACY_SAFE: "Legacy safe",
    SETUP_REQUIRED: "Setup required",
    MIGRATION_REQUIRED: "Migration required",
    MIGRATION_BLOCKED: "Migration blocked",
    READY_FOR_ADMIN_CONFIG: "Ready for Admin config",
    READY_FOR_DYNAMIC_LOGIN: "Ready for dynamic login"
  };
  const label = labels[operationalState] || operationalState.replace(/_/g, " ");
  els.adminStudentConfigStatus.dataset.state = state;
  els.adminStudentConfigStatusLabel.textContent = `Student Group Config: ${label}`;
  els.adminStudentConfigStatusDetail.textContent = !readiness
    ? "Status konfigurasi tidak dapat dibaca. Pengurusan Pelajar kekal dalam mod legasi."
    : `Mod ${readiness.mode === "CONFIG_ENABLED" ? "config" : "legasi selamat"}. ${Number(readiness.counts && readiness.counts.student_groups || 0)} kumpulan, ${Number(readiness.counts && readiness.counts.li_institutions || 0)} institusi.`;
  const diagnostics = readiness ? [...(readiness.issues || []), ...(readiness.migration_issues || [])] : [];
  els.adminStudentConfigIssues.innerHTML = diagnostics.map((item) => (
    `<li>${escapeHtml(String(item.code || "ISSUE").replace(/_/g, " "))}: ${Number(item.count || 0)}</li>`
  )).join("");
  els.adminStudentConfigIssues.hidden = diagnostics.length === 0;
  renderAdminDynamicLoginControlV240(readiness);
}

function renderAdminDynamicLoginControlV240(readiness) {
  const enabled = Boolean(readiness && readiness.enabled === true);
  const ready = Boolean(readiness && readiness.ready_for_dynamic_login === true);
  if (els.adminDynamicLoginStatus) els.adminDynamicLoginStatus.textContent = `Status: ${enabled ? "ON" : "OFF"}`;
  if (els.adminDynamicLoginConfirmLabel) els.adminDynamicLoginConfirmLabel.hidden = enabled;
  if (els.adminDynamicLoginConfirmInput) {
    els.adminDynamicLoginConfirmInput.disabled = enabled || !ready;
    if (enabled || !ready) els.adminDynamicLoginConfirmInput.checked = false;
  }
  if (els.adminDynamicLoginEnableButton) {
    els.adminDynamicLoginEnableButton.hidden = enabled;
  }
  if (els.adminDynamicLoginDisableButton) els.adminDynamicLoginDisableButton.hidden = !enabled;
  updateAdminDynamicLoginEnableStateV240();
}

function updateAdminDynamicLoginEnableStateV240() {
  if (!els.adminDynamicLoginEnableButton || els.adminDynamicLoginEnableButton.hidden) return;
  els.adminDynamicLoginEnableButton.disabled = !els.adminDynamicLoginConfirmInput ||
    els.adminDynamicLoginConfirmInput.disabled || !els.adminDynamicLoginConfirmInput.checked;
}

function setAdminDynamicLoginMessageV240(message, isError) {
  if (!els.adminDynamicLoginMessage) return;
  els.adminDynamicLoginMessage.textContent = message || "";
  els.adminDynamicLoginMessage.classList.toggle("error", Boolean(isError));
}

async function setAdminDynamicLoginEnabledV240(enabled) {
  if (!currentSession || currentSession.role !== "admin") return;
  if (enabled && (!els.adminDynamicLoginConfirmInput || !els.adminDynamicLoginConfirmInput.checked)) return;
  const button = enabled ? els.adminDynamicLoginEnableButton : els.adminDynamicLoginDisableButton;
  if (button) button.disabled = true;
  setAdminDynamicLoginMessageV240(enabled ? "Pengaktifan sedang diproses..." : "Kembali ke login legacy...");
  try {
    const result = await apiPost("setStudentGroupConfigEnabled", Object.assign(buildAdminCredentialPayloadV200(), {
      enabled: enabled,
      confirm_enable: enabled === true
    }));
    if (els.adminDynamicLoginConfirmInput) els.adminDynamicLoginConfirmInput.checked = false;
    setAdminDynamicLoginMessageV240(result.enabled
      ? "Dynamic Student Login telah diaktifkan."
      : "Login legacy telah dipulihkan.");
    await refreshAdminStudentReadinessV240();
    await retryLoadStudentsOnly();
  } catch (error) {
    setAdminDynamicLoginMessageV240(error.message || "Tetapan Dynamic Student Login gagal dikemas kini.", true);
  } finally {
    if (button) button.disabled = false;
    updateAdminDynamicLoginEnableStateV240();
  }
}

async function refreshAdminStudentReadinessV240() {
  if (!currentSession || currentSession.role !== "admin") return;
  const button = els.adminStudentReadinessRefreshButton;
  if (button) button.disabled = true;
  try {
    const readiness = await apiPost("getStudentGroupConfigReadiness", buildAdminCredentialPayloadV200());
    renderAdminStudentReadinessV240(readiness);
    setAdminStudentMigrationMessageV240("Status kesiapsiagaan dikemas kini.");
    return readiness;
  } catch (error) {
    setAdminStudentMigrationMessageV240(error.message || "Status kesiapsiagaan gagal dimuatkan.", true);
  } finally {
    if (button) button.disabled = false;
  }
}

function setAdminStudentMigrationMessageV240(message, isError) {
  if (!els.adminStudentMigrationMessage) return;
  els.adminStudentMigrationMessage.textContent = message || "";
  els.adminStudentMigrationMessage.classList.toggle("error", Boolean(isError));
}

function renderAdminStudentMigrationResultV240(result) {
  if (!els.adminStudentMigrationResult) return;
  const counts = [
    ["Jumlah baris", result && result.total_rows],
    ["Jumlah LI", result && result.total_li],
    ["Padanan kosong", result && result.matched_blank],
    ["Sedia ada", result && result.rows_existing],
    ["Ditulis", result && result.applied],
    ["Tidak sepadan", result && result.unmatched],
    ["Konflik", result && result.conflicts],
    ["Bukan LI dilangkau", result && result.skipped_non_li]
  ];
  els.adminStudentMigrationResult.innerHTML = counts.map(([label, value]) => (
    `<div><dt>${escapeHtml(label)}</dt><dd>${Number(value || 0)}</dd></div>`
  )).join("");
  els.adminStudentMigrationResult.hidden = !result;
}

function updateAdminStudentMigrationApplyStateV240() {
  const cleanDryRun = Boolean(adminStudentMigrationDryRunV240 && adminStudentMigrationDryRunV240.can_apply === true);
  if (els.adminStudentMigrationConfirmInput) {
    els.adminStudentMigrationConfirmInput.disabled = !cleanDryRun;
  }
  if (els.adminStudentMigrationApplyButton) {
    els.adminStudentMigrationApplyButton.disabled = !cleanDryRun || !els.adminStudentMigrationConfirmInput.checked;
  }
}

async function runAdminStudentMigrationDryRunV240() {
  if (!currentSession || currentSession.role !== "admin") return;
  adminStudentMigrationDryRunV240 = null;
  if (els.adminStudentMigrationConfirmInput) els.adminStudentMigrationConfirmInput.checked = false;
  updateAdminStudentMigrationApplyStateV240();
  if (els.adminStudentMigrationDryRunButton) els.adminStudentMigrationDryRunButton.disabled = true;
  setAdminStudentMigrationMessageV240("Dry-run sedang dijalankan...");
  try {
    const result = await apiPost("runStudentInstitutionMigration", Object.assign(buildAdminCredentialPayloadV200(), {
      mode: "dry-run",
      dryRun: true
    }));
    adminStudentMigrationDryRunV240 = result;
    renderAdminStudentMigrationResultV240(result);
    updateAdminStudentMigrationApplyStateV240();
    setAdminStudentMigrationMessageV240(result.can_apply
      ? "Dry-run bersih. Apply hanya tersedia selepas pengesahan."
      : "Apply disekat: selesaikan rekod tidak sepadan atau konflik dahulu.", !result.can_apply);
  } catch (error) {
    renderAdminStudentMigrationResultV240(null);
    setAdminStudentMigrationMessageV240(error.message || "Dry-run gagal.", true);
  } finally {
    if (els.adminStudentMigrationDryRunButton) els.adminStudentMigrationDryRunButton.disabled = false;
  }
}

async function applyAdminStudentMigrationV240() {
  const confirmed = Boolean(els.adminStudentMigrationConfirmInput && els.adminStudentMigrationConfirmInput.checked);
  if (!confirmed || !adminStudentMigrationDryRunV240 || adminStudentMigrationDryRunV240.can_apply !== true) return;
  if (els.adminStudentMigrationApplyButton) els.adminStudentMigrationApplyButton.disabled = true;
  setAdminStudentMigrationMessageV240("Apply migrasi sedang dijalankan...");
  try {
    const result = await apiPost("runStudentInstitutionMigration", Object.assign(buildAdminCredentialPayloadV200(), {
      mode: "apply",
      dryRun: false,
      confirm_apply: true
    }));
    renderAdminStudentMigrationResultV240(result);
    adminStudentMigrationDryRunV240 = null;
    if (els.adminStudentMigrationConfirmInput) els.adminStudentMigrationConfirmInput.checked = false;
    updateAdminStudentMigrationApplyStateV240();
    setAdminStudentMigrationMessageV240(`Apply selesai: ${Number(result.rows_written || 0)} rekod ditulis.`);
    await refreshAdminStudentReadinessV240();
    await retryLoadStudentsOnly();
  } catch (error) {
    setAdminStudentMigrationMessageV240(error.message || "Apply migrasi gagal.", true);
    updateAdminStudentMigrationApplyStateV240();
  }
}

function getAdminStudentGroupV240(code) {
  return adminStudentGroupsV240.find((group) => group.group_code === String(code || "").trim().toUpperCase()) || null;
}

function renderSelectOptionsV240(select, rows, valueField, currentValue, emptyLabel) {
  if (!select) return;
  const previous = currentValue === undefined ? select.value : currentValue;
  const options = rows.map((row) => {
    const value = row[valueField];
    return `<option value="${escapeHtml(value)}">${escapeHtml(row.display_name || value)}${row.active !== true ? " (Tidak Aktif — semasa)" : ""}</option>`;
  });
  select.innerHTML = emptyLabel ? `<option value="">${escapeHtml(emptyLabel)}</option>${options.join("")}` : options.join("");
  if (Array.from(select.options).some((option) => option.value === previous)) select.value = previous;
}

function renderAdminStudentGroupOptionsV240(currentStudent) {
  const currentGroupCode = String(currentStudent && currentStudent.kelas || "").trim().toUpperCase();
  const institutionCodes = new Set(adminLiInstitutionsV240.map((institution) => institution.institution_code));
  const isAssignableGroup = (group) => group.group_code === "LI" || !institutionCodes.has(group.group_code);
  let groups = adminStudentGroupsV240.filter((group) => group.active && isAssignableGroup(group));
  const currentGroup = getAdminStudentGroupV240(currentGroupCode);
  if (currentGroup && currentGroupCode && !groups.some((group) => group.group_code === currentGroup.group_code)) groups = groups.concat([currentGroup]);
  if (!groups.length) {
    groups = [
      { group_code: "A2", display_name: "A2", active: true },
      { group_code: "A3", display_name: "A3", active: true },
      { group_code: "LI", display_name: "LI — Pelajar Latihan Industri", active: true, institution_required: false }
    ];
  }
  renderSelectOptionsV240(els.adminStudentClassInput, groups, "group_code", currentGroupCode || undefined, "");
  const referencedCodes = new Set(adminStudentsV200.map((student) => student.kelas).filter(Boolean));
  const filterGroups = adminStudentGroupsV240.length
    ? adminStudentGroupsV240.filter((group) => group.active || referencedCodes.has(group.group_code))
    : groups;
  [els.adminStudentClassFilter, els.adminMasterClass, document.querySelector("#statsClassSelect")].forEach((select) => {
    if (!select) return;
    renderSelectOptionsV240(select, filterGroups, "group_code", select.value, "Semua");
  });
  updateAdminStudentInstitutionFieldV240(currentStudent && currentStudent.institution_code);
}

function updateAdminStudentInstitutionFieldV240(preferredInstitutionCode) {
  if (!els.adminStudentInstitutionField || !els.adminStudentInstitutionInput) return;
  const selectedGroupCode = String(els.adminStudentClassInput && els.adminStudentClassInput.value || "").trim().toUpperCase();
  const requiresInstitution = selectedGroupCode === "LI";
  els.adminStudentInstitutionField.hidden = !requiresInstitution;
  els.adminStudentInstitutionInput.disabled = !requiresInstitution;
  els.adminStudentInstitutionInput.required = requiresInstitution;
  if (!requiresInstitution) {
    els.adminStudentInstitutionInput.innerHTML = "";
    return;
  }
  const editingStudent = adminStudentsV200.find((student) => student.student_id === adminEditingStudentIdV200);
  const currentCode = String(preferredInstitutionCode || editingStudent && editingStudent.institution_code || "").trim().toUpperCase();
  let institutions = adminLiInstitutionsV240.filter((institution) => institution.active);
  const current = adminLiInstitutionsV240.find((institution) => institution.institution_code === currentCode);
  if (current && !current.active && !institutions.some((institution) => institution.institution_code === currentCode)) institutions = institutions.concat([current]);
  renderSelectOptionsV240(els.adminStudentInstitutionInput, institutions, "institution_code", currentCode, "Pilih institusi");
}

function renderAdminStudentGroupListV240() {
  if (!els.adminStudentGroupList) return;
  els.adminStudentGroupList.innerHTML = adminStudentGroupsV240.length
    ? adminStudentGroupsV240.map((group) => adminStudentConfigCardV240(group, "group")).join("")
    : '<div class="empty-state">Tiada konfigurasi kumpulan tersedia.</div>';
}

function renderAdminLiInstitutionListV240() {
  if (!els.adminLiInstitutionList) return;
  els.adminLiInstitutionList.innerHTML = adminLiInstitutionsV240.length
    ? adminLiInstitutionsV240.map((institution) => adminStudentConfigCardV240(institution, "institution")).join("")
    : '<div class="empty-state">Tiada konfigurasi institusi tersedia.</div>';
}

function adminStudentConfigCardV240(record, kind) {
  const isGroup = kind === "group";
  const code = isGroup ? record.group_code : record.institution_code;
  return `<article class="admin-student-config-card ${record.active ? "is-active" : "is-inactive"}">
    <div><div class="admin-student-code-row"><span class="admin-student-id">${escapeHtml(code)}</span><span class="clay-status-badge ${record.active ? "is-active" : "is-inactive"}">${record.active ? "Aktif" : "Tidak Aktif"}</span></div>
    <h4>${escapeHtml(record.display_name || code)}</h4><p>Susunan ${Number(record.sort_order)}</p></div>
    <div class="admin-student-actions"><button class="secondary-action" type="button" data-config-edit="${kind}" data-config-code="${escapeHtml(code)}">Edit</button>
    <button class="${record.active ? "danger-action" : "success-action"}" type="button" data-config-toggle="${kind}" data-config-code="${escapeHtml(code)}" data-next-active="${record.active ? "false" : "true"}">${record.active ? "Nyahaktif" : "Aktifkan"}</button></div>
  </article>`;
}

function openAdminStudentGroupEditorV240(code) {
  const group = code ? getAdminStudentGroupV240(code) : null;
  adminEditingStudentGroupCodeV240 = group ? group.group_code : "";
  els.adminStudentGroupForm.reset();
  els.adminStudentGroupEditorTitle.textContent = group ? "Edit Kumpulan" : "Tambah Kumpulan";
  els.adminStudentGroupCodeInput.value = group ? group.group_code : "";
  els.adminStudentGroupCodeInput.readOnly = Boolean(group);
  els.adminStudentGroupNameInput.value = group ? group.display_name : "";
  els.adminStudentGroupSortInput.value = group ? group.sort_order : Math.max(10, ...adminStudentGroupsV240.map((item) => item.sort_order + 10));
  els.adminStudentGroupActiveInput.checked = group ? group.active : true;
  els.adminStudentGroupActiveField.hidden = Boolean(group);
  els.adminStudentGroupVersionInput.value = group ? group.config_version : 0;
  els.adminStudentGroupEditorMessage.textContent = "";
  els.adminStudentGroupEditor.hidden = false;
  els.adminStudentGroupCodeInput.focus();
}

function openAdminLiInstitutionEditorV240(code) {
  const institution = adminLiInstitutionsV240.find((item) => item.institution_code === code) || null;
  adminEditingLiInstitutionCodeV240 = institution ? institution.institution_code : "";
  els.adminLiInstitutionForm.reset();
  els.adminLiInstitutionEditorTitle.textContent = institution ? "Edit Institusi" : "Tambah Institusi";
  els.adminLiInstitutionCodeInput.value = institution ? institution.institution_code : "";
  els.adminLiInstitutionCodeInput.readOnly = Boolean(institution);
  els.adminLiInstitutionNameInput.value = institution ? institution.display_name : "";
  els.adminLiInstitutionSortInput.value = institution ? institution.sort_order : Math.max(10, ...adminLiInstitutionsV240.map((item) => item.sort_order + 10));
  els.adminLiInstitutionActiveInput.checked = institution ? institution.active : true;
  els.adminLiInstitutionActiveField.hidden = Boolean(institution);
  els.adminLiInstitutionVersionInput.value = institution ? institution.config_version : 0;
  els.adminLiInstitutionEditorMessage.textContent = "";
  els.adminLiInstitutionEditor.hidden = false;
  els.adminLiInstitutionCodeInput.focus();
}

function closeAdminStudentGroupEditorV240() { adminEditingStudentGroupCodeV240 = ""; if (els.adminStudentGroupEditor) els.adminStudentGroupEditor.hidden = true; }
function closeAdminLiInstitutionEditorV240() { adminEditingLiInstitutionCodeV240 = ""; if (els.adminLiInstitutionEditor) els.adminLiInstitutionEditor.hidden = true; }

async function saveAdminStudentGroupV240(event) {
  event.preventDefault();
  const group = { group_code: els.adminStudentGroupCodeInput.value.trim().toUpperCase(), display_name: els.adminStudentGroupNameInput.value.trim(), sort_order: Number(els.adminStudentGroupSortInput.value) };
  const editing = Boolean(adminEditingStudentGroupCodeV240);
  if (!editing) {
    group.active = els.adminStudentGroupActiveInput.checked;
    group.institution_required = group.group_code === "LI";
  }
  const payload = Object.assign(buildAdminCredentialPayloadV200(), { student_group: group, group_code: editing ? adminEditingStudentGroupCodeV240 : group.group_code });
  if (editing) payload.expected_config_version = Number(els.adminStudentGroupVersionInput.value);
  els.adminSaveStudentGroupButton.disabled = true;
  try { await apiPost(editing ? "updateStudentGroup" : "createStudentGroup", payload); closeAdminStudentGroupEditorV240(); await loadAdminStudentConfigV240(); await refreshPublicStudentsAfterAdminWriteV200(); setStudentConfigMessageV240(els.adminStudentGroupsMessage, "Kumpulan berjaya disimpan."); }
  catch (error) { setStudentConfigMessageV240(els.adminStudentGroupEditorMessage, cleanApiError(error.message || "Kumpulan gagal disimpan."), true); }
  finally { els.adminSaveStudentGroupButton.disabled = false; }
}

async function saveAdminLiInstitutionV240(event) {
  event.preventDefault();
  const institution = { institution_code: els.adminLiInstitutionCodeInput.value.trim().toUpperCase(), display_name: els.adminLiInstitutionNameInput.value.trim(), sort_order: Number(els.adminLiInstitutionSortInput.value) };
  const editing = Boolean(adminEditingLiInstitutionCodeV240);
  if (!editing) institution.active = els.adminLiInstitutionActiveInput.checked;
  const payload = Object.assign(buildAdminCredentialPayloadV200(), { li_institution: institution, institution_code: editing ? adminEditingLiInstitutionCodeV240 : institution.institution_code });
  if (editing) payload.expected_config_version = Number(els.adminLiInstitutionVersionInput.value);
  els.adminSaveLiInstitutionButton.disabled = true;
  try { await apiPost(editing ? "updateLiInstitution" : "createLiInstitution", payload); closeAdminLiInstitutionEditorV240(); await loadAdminStudentConfigV240(); await refreshPublicStudentsAfterAdminWriteV200(); setStudentConfigMessageV240(els.adminLiInstitutionsMessage, "Institusi berjaya disimpan."); }
  catch (error) { setStudentConfigMessageV240(els.adminLiInstitutionEditorMessage, cleanApiError(error.message || "Institusi gagal disimpan."), true); }
  finally { els.adminSaveLiInstitutionButton.disabled = false; }
}

function handleAdminStudentGroupActionV240(event) { handleAdminStudentConfigActionV240(event, "group"); }
function handleAdminLiInstitutionActionV240(event) { handleAdminStudentConfigActionV240(event, "institution"); }

function handleAdminStudentConfigActionV240(event, kind) {
  const edit = event.target.closest(`[data-config-edit="${kind}"]`);
  if (edit) { if (kind === "group") openAdminStudentGroupEditorV240(edit.dataset.configCode); else openAdminLiInstitutionEditorV240(edit.dataset.configCode); return; }
  const toggle = event.target.closest(`[data-config-toggle="${kind}"]`);
  if (toggle) toggleAdminStudentConfigV240(kind, toggle.dataset.configCode, toggle.dataset.nextActive === "true");
}

async function toggleAdminStudentConfigV240(kind, code, active) {
  const record = kind === "group" ? getAdminStudentGroupV240(code) : adminLiInstitutionsV240.find((item) => item.institution_code === code);
  if (!record || !await confirmDialogV247(`Sahkan untuk ${active ? "aktifkan" : "nyahaktifkan"} ${record.display_name || code}?`)) return;
  const payload = Object.assign(buildAdminCredentialPayloadV200(), { expected_config_version: record.config_version, active });
  payload[kind === "group" ? "group_code" : "institution_code"] = code;
  setAdminStudentConfigBusyV240(true);
  try { await apiPost(kind === "group" ? "toggleStudentGroupStatus" : "toggleLiInstitutionStatus", payload); await loadAdminStudentConfigV240(); await refreshPublicStudentsAfterAdminWriteV200(); }
  catch (error) { setStudentConfigMessageV240(kind === "group" ? els.adminStudentGroupsMessage : els.adminLiInstitutionsMessage, cleanApiError(error.message || "Status gagal dikemas kini."), true); }
  finally { setAdminStudentConfigBusyV240(false); }
}

function setStudentConfigMessageV240(element, message, isError) { if (!element) return; element.textContent = message || ""; element.classList.toggle("error", Boolean(isError)); }

async function loadAdminStudentsV200() {
  if (!currentSession || currentSession.role !== "admin" || !els.adminStudentList) return;
  setAdminStudentsBusyV200(true);
  setAdminStudentsMessageV200("Memuatkan senarai pelajar...");
  try {
    const response = await apiPost("getAdminStudents", buildAdminCredentialPayloadV200());
    adminStudentsV200 = (Array.isArray(response) ? response : response && response.students || [])
      .map(normalizeAdminStudentV200);
    renderAdminStudentGroupOptionsV240();
    setAdminStudentsMessageV200("");
    renderAdminStudentsV200();
    loadProfilePhotoThumbnailsForStudents(adminStudentsV200.filter((student) => student.has_profile_photo).map((student) => student.student_id));
  } catch (error) {
    adminStudentsV200 = [];
    els.adminStudentList.innerHTML = `
      <div class="empty-state admin-student-retry-state">
        <p>Senarai pelajar gagal dimuatkan.</p>
        <button class="secondary-action" type="button" data-admin-student-retry>Cuba Lagi</button>
      </div>`;
    setAdminStudentsMessageV200(safeAdminStudentErrorV200(error, "Senarai pelajar gagal dimuatkan."), true);
  } finally {
    setAdminStudentsBusyV200(false);
  }
}

function setAdminStudentsBusyV200(isBusy) {
  [els.adminStudentsRefreshButton, els.adminAddStudentButton].forEach((button) => {
    if (button) button.disabled = Boolean(isBusy);
  });
  if (els.adminStudentsRefreshButton) {
    els.adminStudentsRefreshButton.textContent = isBusy ? "Memuat..." : "Refresh Pelajar";
  }
  if (els.adminStudentList) els.adminStudentList.setAttribute("aria-busy", String(Boolean(isBusy)));
}

function setAdminStudentsMessageV200(message, isError) {
  if (!els.adminStudentsMessage) return;
  els.adminStudentsMessage.textContent = message || "";
  els.adminStudentsMessage.classList.toggle("error", Boolean(isError));
}

function safeAdminStudentErrorV200(error, fallback) {
  const message = String(error && error.message || "");
  if (/duplicate|sudah digunakan|telah wujud|diperlukan|tidak sah|tidak ditemui|tidak aktif|kumpulan|institusi|config_version/i.test(message)) {
    return message;
  }
  return fallback;
}

function getFilteredAdminStudentsV200() {
  const classFilter = els.adminStudentClassFilter ? els.adminStudentClassFilter.value : "all";
  const statusFilter = els.adminStudentStatusFilter ? els.adminStudentStatusFilter.value : "all";
  const query = els.adminStudentSearchInput ? els.adminStudentSearchInput.value.trim().toLowerCase() : "";
  return adminStudentsV200.filter((student) => {
    const classMatches = !classFilter || classFilter === "all" || student.kelas === classFilter;
    const statusMatches = !statusFilter || statusFilter === "all" || student.status === statusFilter;
    const searchMatches = !query || [student.student_id, student.no_matrik, student.nama]
      .some((value) => String(value || "").toLowerCase().includes(query));
    return classMatches && statusMatches && searchMatches;
  });
}

function renderAdminStudentsV200() {
  if (!els.adminStudentList) return;
  const filtered = getFilteredAdminStudentsV200();
  if (!filtered.length) {
    els.adminStudentList.innerHTML = '<div class="empty-state">Tiada pelajar sepadan dengan tapisan.</div>';
    return;
  }
  els.adminStudentList.innerHTML = filtered.map(adminStudentCardV200).join("");
}

function adminStudentCardV200(student) {
  const isActive = student.status === "AKTIF";
  const liBadge = student.kelas === "LI"
    ? '<span class="student-li-badge" aria-label="Pelajar Latihan Industri (LI)">LI</span>'
    : "";
  const contact = [student.email, student.no_tel].filter(Boolean).map(escapeHtml).join(" · ") || "Tiada maklumat hubungan";
  return `
    <details class="admin-student-card ${isActive ? "is-active" : "is-inactive"}">
      <summary class="admin-student-card-heading">
        <div class="admin-student-identity">
          ${profilePhotoMarkup(student.student_id, student.nama, "profile-photo-thumbnail", [student.kelas, student.student_id].filter(Boolean).join(" · "))}
          <div>
            <h4>${escapeHtml(student.nama)}</h4>
            <p>${escapeHtml(getAdminStudentGroupV240(student.kelas)?.display_name || student.kelas || "-")} · ${escapeHtml(student.no_matrik)}</p>
          </div>
        </div>
        <span class="clay-status-badge ${isActive ? "is-active" : "is-inactive"}">${isActive ? "Aktif" : "Tidak Aktif"}</span>
        <span class="admin-student-expand-hint"></span>
      </summary>
      <p class="admin-student-code-row"><span class="admin-student-id">${escapeHtml(student.student_id)}</span>${liBadge} ${escapeHtml(student.jantina || "-")}</p>
      <p class="admin-student-contact">${contact}${student.institution_code ? ` · Institusi: ${escapeHtml(adminLiInstitutionsV240.find((item) => item.institution_code === student.institution_code)?.display_name || student.institution_code)}` : ""}</p>
      ${student.catatan ? `<p class="admin-student-note">${escapeHtml(student.catatan)}</p>` : ""}
      <div class="admin-student-actions">
        <button class="secondary-action" type="button" data-admin-student-edit="${escapeHtml(student.student_id)}">Edit</button>
        ${student.has_profile_photo ? `<button class="danger-action" type="button" data-admin-student-photo-remove="${escapeHtml(student.student_id)}">Buang Foto</button>` : '<span class="profile-photo-indicator">Tiada foto</span>'}
        <button class="${isActive ? "danger-action" : "success-action"}" type="button"
          data-admin-student-toggle="${escapeHtml(student.student_id)}" data-next-active="${isActive ? "false" : "true"}">
          ${isActive ? "Nyahaktif" : "Aktifkan"}
        </button>
      </div>
    </details>`;
}

function handleAdminStudentListActionV200(event) {
  const retry = event.target.closest("[data-admin-student-retry]");
  if (retry) {
    loadAdminStudentsV200();
    return;
  }
  const removePhoto = event.target.closest("[data-admin-student-photo-remove]");
  if (removePhoto) {
    removeAdminStudentProfilePhoto(removePhoto.dataset.adminStudentPhotoRemove, removePhoto);
    return;
  }
  const edit = event.target.closest("[data-admin-student-edit]");
  if (edit) {
    openAdminStudentEditEditorV200(edit.dataset.adminStudentEdit);
    return;
  }
  const toggle = event.target.closest("[data-admin-student-toggle]");
  if (toggle) {
    toggleAdminStudentStatusV200(toggle.dataset.adminStudentToggle, toggle.dataset.nextActive === "true");
  }
}

function openAdminStudentCreateEditorV200() {
  adminEditingStudentIdV200 = "";
  els.adminStudentForm.reset();
  els.adminStudentEditorTitle.textContent = "Tambah Pelajar";
  els.adminStudentIdInput.readOnly = false;
  renderAdminStudentGroupOptionsV240();
  if (Array.from(els.adminStudentClassInput.options).some((option) => option.value === "A2")) els.adminStudentClassInput.value = "A2";
  updateAdminStudentInstitutionFieldV240();
  els.adminStudentStatusInput.value = "AKTIF";
  els.adminStudentEditorMessage.textContent = "";
  els.adminStudentEditor.hidden = false;
  els.adminStudentIdInput.focus();
}

function openAdminStudentEditEditorV200(studentId) {
  const student = adminStudentsV200.find((item) => item.student_id === studentId);
  if (!student) return;
  adminEditingStudentIdV200 = student.student_id;
  els.adminStudentEditorTitle.textContent = "Edit Pelajar";
  els.adminStudentIdInput.value = student.student_id;
  els.adminStudentIdInput.readOnly = true;
  els.adminStudentMatricInput.value = student.no_matrik;
  els.adminStudentNameInput.value = student.nama;
  els.adminStudentEmailInput.value = student.email;
  els.adminStudentPhoneInput.value = student.no_tel;
  renderAdminStudentGroupOptionsV240(student);
  els.adminStudentClassInput.value = student.kelas || "A2";
  updateAdminStudentInstitutionFieldV240(student.institution_code);
  els.adminStudentGenderInput.value = student.jantina;
  els.adminStudentStatusInput.value = student.status || "AKTIF";
  els.adminStudentNoteInput.value = student.catatan;
  els.adminStudentEditorMessage.textContent = "";
  els.adminStudentEditor.hidden = false;
  els.adminStudentNameInput.focus();
}

function closeAdminStudentEditorV200() {
  adminEditingStudentIdV200 = "";
  if (els.adminStudentForm) els.adminStudentForm.reset();
  if (els.adminStudentIdInput) els.adminStudentIdInput.readOnly = false;
  if (els.adminStudentEditorMessage) els.adminStudentEditorMessage.textContent = "";
  if (els.adminStudentInstitutionField) els.adminStudentInstitutionField.hidden = true;
  if (els.adminStudentInstitutionInput) { els.adminStudentInstitutionInput.disabled = true; els.adminStudentInstitutionInput.required = false; }
  if (els.adminStudentEditor) els.adminStudentEditor.hidden = true;
}

function buildAdminStudentFormPayloadV200() {
  return {
    student_id: els.adminStudentIdInput.value.trim(),
    no_matrik: els.adminStudentMatricInput.value.trim(),
    nama: els.adminStudentNameInput.value.trim(),
    email: els.adminStudentEmailInput.value.trim(),
    no_tel: els.adminStudentPhoneInput.value.trim(),
    kelas: els.adminStudentClassInput.value,
    institution_code: els.adminStudentInstitutionInput && !els.adminStudentInstitutionInput.disabled
      ? els.adminStudentInstitutionInput.value
      : "",
    jantina: els.adminStudentGenderInput.value,
    status: els.adminStudentStatusInput.value,
    catatan: els.adminStudentNoteInput.value.trim()
  };
}

async function handleAdminStudentSubmitV200(event) {
  event.preventDefault();
  if (els.adminSaveStudentButton.disabled) return;
  const student = buildAdminStudentFormPayloadV200();
  if (!student.student_id || !student.no_matrik || !student.nama) {
    setAdminStudentEditorMessageV200("ID pelajar, no. matrik dan nama diperlukan.", true);
    return;
  }
  if (student.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
    setAdminStudentEditorMessageV200("Format e-mel tidak sah.", true);
    return;
  }
  const action = adminEditingStudentIdV200 ? "updateStudent" : "createStudent";
  const verb = adminEditingStudentIdV200 ? "mengemas kini" : "menambah";
  if (!await confirmDialogV247(`Sahkan untuk ${verb} pelajar ${student.nama}?`)) return;
  els.adminSaveStudentButton.disabled = true;
  globalThis.setButtonLoadingVisualV220?.(els.adminSaveStudentButton, true);
  setAdminStudentEditorMessageV200("Menyimpan pelajar...");
  try {
    const payload = Object.assign(buildAdminCredentialPayloadV200(), { student });
    if (adminEditingStudentIdV200) payload.student_id = adminEditingStudentIdV200;
    await apiPost(action, payload);
    closeAdminStudentEditorV200();
    await loadAdminStudentsV200();
    await refreshPublicStudentsAfterAdminWriteV200();
    setAdminStudentsMessageV200("Maklumat pelajar berjaya disimpan.");
  } catch (error) {
    setAdminStudentEditorMessageV200(safeAdminStudentErrorV200(error, "Maklumat pelajar gagal disimpan."), true);
  } finally {
    els.adminSaveStudentButton.disabled = false;
    globalThis.setButtonLoadingVisualV220?.(els.adminSaveStudentButton, false);
  }
}

function setAdminStudentEditorMessageV200(message, isError) {
  if (!els.adminStudentEditorMessage) return;
  els.adminStudentEditorMessage.textContent = message || "";
  els.adminStudentEditorMessage.classList.toggle("error", Boolean(isError));
}

async function toggleAdminStudentStatusV200(studentId, active) {
  const student = adminStudentsV200.find((item) => item.student_id === studentId);
  if (!student) return;
  const actionText = active ? "aktifkan" : "nyahaktifkan";
  if (!await confirmDialogV247(`Sahkan untuk ${actionText} ${student.nama}?`)) return;
  setAdminStudentsBusyV200(true);
  try {
    await apiPost("toggleStudentStatus", Object.assign(buildAdminCredentialPayloadV200(), {
      student_id: studentId,
      active
    }));
    await loadAdminStudentsV200();
    await refreshPublicStudentsAfterAdminWriteV200();
    setAdminStudentsMessageV200(`Pelajar berjaya di${active ? "aktifkan" : "nyahaktifkan"}.`);
  } catch (error) {
    setAdminStudentsMessageV200(safeAdminStudentErrorV200(error, "Status pelajar gagal dikemas kini."), true);
  } finally {
    setAdminStudentsBusyV200(false);
  }
}

async function refreshPublicStudentsAfterAdminWriteV200() {
  if (ALLOW_MOCK_MODE) {
    applyStudentLoginDirectoryV240(normalizeStudentLoginDirectoryV240(buildMockStudentLoginDirectoryV240()));
    return;
  }
  try {
    const response = await apiGet("getStudentLoginDirectory");
    applyStudentLoginDirectoryV240(normalizeStudentLoginDirectoryV240(response));
  } catch (error) {
    // Admin write is already complete; the next login refresh will reload public students.
  }
}

async function loadAdminOutingTypesV200() {
  if (!currentSession || currentSession.role !== "admin") {
    return;
  }
  setAdminDashboardBusyV200(true);
  setAdminDashboardMessageV200("Memuatkan jenis outing...");
  els.adminTypeList.innerHTML = '<div class="empty-state">Memuatkan konfigurasi...</div>';
  try {
    const rows = await apiPost("getAdminOutingTypes", buildAdminCredentialPayloadV200());
    adminOutingTypes = Array.isArray(rows) ? rows.slice().sort(adminOutingTypeSortV200) : [];
    setOperationalOutingTypesV220(adminOutingTypes);
    renderAdminMasterTypeOptionsV220();
    renderAdminOutingTypesV200();
    loadAdminOutingConfigReadinessV220();
    setAdminDashboardMessageV200("");
  } catch (error) {
    adminOutingTypes = [];
    renderAdminOutingTypesErrorV200(error);
  } finally {
    setAdminDashboardBusyV200(false);
  }
}

function adminOutingTypeSortV200(left, right) {
  const difference = Number(left.sort_order || 0) - Number(right.sort_order || 0);
  return difference || String(left.display_name || left.type_code || "")
    .localeCompare(String(right.display_name || right.type_code || ""));
}

function renderAdminOutingTypesV200() {
  if (!adminOutingTypes.length) {
    els.adminTypeList.innerHTML = '<div class="empty-state">Tiada jenis outing dikonfigurasi.</div>';
    return;
  }
  els.adminTypeList.innerHTML = adminOutingTypes.map((type) => {
    const active = type.active === true;
    const dateSummaryItems = [
      type.application_open_date ? `Buka ${formatDisplayDate(type.application_open_date)}` : "",
      type.application_close_date ? `Tutup ${formatDisplayDate(type.application_close_date)}` : ""
    ].filter(Boolean);
    const timeSummaryItems = [
      type.application_open_time ? `Buka ${formatAdminTimeOnlyV200(type.application_open_time)}` : "",
      type.application_close_time ? `Tutup ${formatAdminTimeOnlyV200(type.application_close_time)}` : "",
      type.fixed_return_time ? `Pulang ${formatAdminTimeOnlyV200(type.fixed_return_time)}` : ""
    ].filter(Boolean);
    const departureSummary = [
      type.departure_allowed_days ? formatAdminDaysV200(type.departure_allowed_days) : "Tiada had hari",
      type.earliest_departure_time ? `mulai ${formatAdminTimeOnlyV200(type.earliest_departure_time)}` : "tiada masa minimum"
    ].join(" · ");
    const timeSummary = (timeSummaryItems.length ? timeSummaryItems : ["Tiada masa tetap"])
      .map((item) => `<span>${escapeHtml(item)}</span>`)
      .join("");
    return `
      <article class="admin-type-card ${active ? "is-active" : "is-inactive"}" data-admin-type-code="${escapeHtml(type.type_code)}">
        <div class="admin-type-card-heading">
          <div>
            <small>${escapeHtml(type.type_code)}</small>
            <h3>${escapeHtml(type.display_name)}</h3>
          </div>
          <span class="status-badge ${active ? "approved" : "rejected"}">${active ? "Aktif" : "Tidak Aktif"}</span>
        </div>
        <p>${escapeHtml(type.description || "Tiada penerangan.")}</p>
        <dl class="admin-type-meta">
          <div><dt>Turutan</dt><dd>${escapeHtml(type.sort_order)}</dd></div>
          <div><dt>Hari</dt><dd>${escapeHtml(formatAdminDaysV200(type.allowed_days))}</dd></div>
          <div><dt>Tarikh</dt><dd>${escapeHtml(dateSummaryItems.join(" · ") || "Tiada had tarikh")}</dd></div>
          <div><dt>Masa</dt><dd class="admin-time-stack">${timeSummary}</dd></div>
          <div><dt>Keluar</dt><dd>${escapeHtml(departureSummary)}</dd></div>
          <div><dt>Versi</dt><dd>v${escapeHtml(type.config_version)}</dd></div>
        </dl>
        <div class="admin-type-actions">
          <button class="secondary-action" type="button" data-admin-edit="${escapeHtml(type.type_code)}">Edit</button>
          <button class="${active ? "danger-action" : "primary-action"}" type="button" data-admin-toggle="${escapeHtml(type.type_code)}">
            ${active ? "Nyahaktif" : "Aktifkan"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function renderAdminOutingTypesErrorV200(error) {
  const message = safeAdminApiMessageV200(error, "Konfigurasi gagal dimuatkan.");
  setAdminDashboardMessageV200(message, true);
  els.adminTypeList.innerHTML = `
    <div class="empty-state admin-error-state">
      <p>${escapeHtml(message)}</p>
      <button class="secondary-action" type="button" data-admin-retry="1">Cuba Lagi</button>
    </div>
  `;
}

function handleAdminTypeListActionV200(event) {
  const retryButton = event.target.closest("[data-admin-retry]");
  if (retryButton) {
    loadAdminOutingTypesV200();
    return;
  }
  const editButton = event.target.closest("[data-admin-edit]");
  if (editButton) {
    openAdminEditEditorV200(editButton.dataset.adminEdit);
    return;
  }
  const toggleButton = event.target.closest("[data-admin-toggle]");
  if (toggleButton) {
    handleAdminToggleV200(toggleButton.dataset.adminToggle, toggleButton);
  }
}

function openAdminCreateEditorV200() {
  adminEditingTypeCode = "";
  els.adminOutingTypeForm.reset();
  els.adminEditorTitle.textContent = "Tambah Jenis Outing";
  els.adminTypeCodeInput.readOnly = false;
  els.adminTypeCodeInput.value = "";
  els.adminConfigVersionInput.value = "";
  els.adminActiveField.hidden = false;
  els.adminActiveInput.value = "true";
  els.adminSortOrderInput.value = String(getNextAdminSortOrderV200());
  setAdminDefaultRulesV200();
  setAdminEditorMessageV200("");
  els.adminTypeEditor.hidden = false;
  els.adminTypeCodeInput.focus();
  els.adminTypeEditor.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openAdminEditEditorV200(typeCode) {
  const type = adminOutingTypes.find((item) => item.type_code === typeCode);
  if (!type) {
    setAdminDashboardMessageV200("Jenis outing tidak ditemui. Sila refresh.", true);
    return;
  }
  adminEditingTypeCode = type.type_code;
  els.adminOutingTypeForm.reset();
  els.adminEditorTitle.textContent = `Edit ${type.display_name}`;
  els.adminTypeCodeInput.value = type.type_code;
  els.adminTypeCodeInput.readOnly = true;
  els.adminConfigVersionInput.value = String(type.config_version);
  els.adminDisplayNameInput.value = type.display_name || "";
  els.adminDescriptionInput.value = type.description || "";
  els.adminSortOrderInput.value = String(type.sort_order || 1);
  els.adminActiveField.hidden = true;
  els.adminOpenDateInput.value = type.application_open_date || "";
  els.adminCloseDateInput.value = type.application_close_date || "";
  els.adminOpenTimeInput.value = type.application_open_time || "";
  els.adminCloseTimeInput.value = type.application_close_time || "";
  els.adminEarliestDepartureTimeInput.value = type.earliest_departure_time || "";
  els.adminFixedReturnTimeInput.value = type.fixed_return_time || "";
  setAdminAllowedDaysV200(type.allowed_days);
  setAdminDepartureAllowedDaysV220(type.departure_allowed_days);
  getAdminRuleInputMapV200().forEach(([field, input]) => {
    input.checked = type[field] === true;
  });
  setAdminEditorMessageV200("");
  els.adminTypeEditor.hidden = false;
  els.adminDisplayNameInput.focus();
  els.adminTypeEditor.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeAdminEditorV200() {
  adminEditingTypeCode = "";
  if (els.adminOutingTypeForm) els.adminOutingTypeForm.reset();
  if (els.adminTypeCodeInput) els.adminTypeCodeInput.readOnly = false;
  if (els.adminTypeEditor) els.adminTypeEditor.hidden = true;
  setAdminEditorMessageV200("");
}

function setAdminDefaultRulesV200() {
  els.adminAllowedDays.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.checked = true;
  });
  if (els.adminDepartureAllowedDays) {
    els.adminDepartureAllowedDays.querySelectorAll('input[type="checkbox"]').forEach((input) => {
      input.checked = false;
    });
  }
  getAdminRuleInputMapV200().forEach(([field, input]) => {
    input.checked = [
      "require_purpose",
      "require_location",
      "require_vehicle",
      "require_warden_approval",
      "require_selfie"
    ].includes(field);
  });
}

function getAdminRuleInputMapV200() {
  return [
    ["same_day_only", els.adminSameDayInput],
    ["require_leave_date", els.adminRequireLeaveDateInput],
    ["require_return_date", els.adminRequireReturnDateInput],
    ["require_return_time", els.adminRequireReturnTimeInput],
    ["require_departure_time", els.adminRequireDepartureTimeInput],
    ["require_guardian_phone", els.adminRequireGuardianPhoneInput],
    ["require_guardian_relation", els.adminRequireGuardianRelationInput],
    ["require_emergency_reason", els.adminRequireEmergencyReasonInput],
    ["require_purpose", els.adminRequirePurposeInput],
    ["require_location", els.adminRequireLocationInput],
    ["require_vehicle", els.adminRequireVehicleInput],
    ["require_warden_approval", els.adminRequireWardenApprovalInput],
    ["require_selfie", els.adminRequireSelfieInput]
  ];
}

function setAdminAllowedDaysV200(allowedDays) {
  setAdminDaySelectionV220(els.adminAllowedDays, allowedDays);
}

function clearAdminOptionalInputV240(input) {
  clearAdminTimeInputV200(input);
}

function clearAdminTimeInputV200(input) {
  if (!input) return;
  input.value = "";
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.focus();
}

async function loadAdminOutingConfigReadinessV220() {
  if (!currentSession || currentSession.role !== "admin") return;
  if (els.adminConfigStatusLabel) els.adminConfigStatusLabel.textContent = "Semakan Config...";
  if (els.adminConfigStatusDetails) els.adminConfigStatusDetails.textContent = "Status konfigurasi sedang dimuatkan.";
  if (els.adminConfigReadinessReasons) els.adminConfigReadinessReasons.innerHTML = "";
  try {
    const result = await apiPost("getOutingConfigReadiness", buildAdminCredentialPayloadV200());
    renderAdminOutingConfigReadinessV220(result);
  } catch (error) {
    renderAdminOutingConfigReadinessV220({
      config_mode_label: "Tidak dapat disahkan",
      ready: false,
      readiness_label: "Not Ready",
      reasons: ["Semakan readiness gagal dimuatkan."]
    });
  }
}

function renderAdminOutingConfigReadinessV220(result) {
  const readiness = result || {};
  const ready = readiness.ready === true;
  const configActive = readiness.config_mode === "CONFIG_DRIVEN";
  const state = !ready ? "issue" : (configActive ? "active" : "legacy");
  const label = state === "active" ? "Config Active" : (state === "legacy" ? "Legacy" : "Config Issue");
  const modeLabel = readiness.config_mode_label || (configActive ? "Config-driven (Active)" : "Legacy (Production)");
  const detailsText = configActive
    ? `Config-driven${ready ? " (Active) · Ready" : " Active · Not Ready"}`
    : `${modeLabel} · Config-driven ${ready ? "Ready" : "Not Ready"}`;
  if (els.adminConfigStatus) {
    els.adminConfigStatus.dataset.state = state;
    els.adminConfigStatus.open = false;
  }
  if (els.adminConfigStatusLabel) els.adminConfigStatusLabel.textContent = label;
  if (els.adminConfigStatusSummary) {
    els.adminConfigStatusSummary.title = detailsText;
    els.adminConfigStatusSummary.setAttribute("aria-label", `${label}. ${detailsText}`);
  }
  if (els.adminConfigStatusDetails) els.adminConfigStatusDetails.textContent = detailsText;
  if (els.adminConfigReadinessReasons) {
    const reasons = Array.isArray(readiness.reasons) ? readiness.reasons : [];
    els.adminConfigReadinessReasons.innerHTML = reasons
      .map((reason) => `<li>${escapeHtml(reason)}</li>`)
      .join("");
    els.adminConfigReadinessReasons.hidden = reasons.length === 0;
  }
}

function getSafeGuardPolicyMessageV220(error) {
  const message = String(error && error.message || "").trim();
  const dateRule = /^Tarikh keluar yang diluluskan ialah \d{1,2} (?:Januari|Februari|Mac|April|Mei|Jun|Julai|Ogos|September|Oktober|November|Disember) \d{4}\. Sahkan Keluar hanya boleh dibuat pada tarikh tersebut\.$/;
  const timeRule = /^Pelajar hanya dibenarkan keluar mulai \d{1,2}:\d{2} (?:Pagi|Tengah Hari|Petang|Malam)\.$/;
  const dayRule = /^[A-Za-z0-9À-ÿ ()\/'_-]{1,100} hanya dibenarkan keluar pada hari (?:Ahad|Isnin|Selasa|Rabu|Khamis|Jumaat|Sabtu)(?:(?:, | atau )(?:Ahad|Isnin|Selasa|Rabu|Khamis|Jumaat|Sabtu))*\.$/;
  return dateRule.test(message) || timeRule.test(message) || dayRule.test(message) ? message : "";
}

function setOperationalOutingTypesV220(rows) {
  const normalized = normalizeStudentOutingTypesV200(rows);
  if (normalized.length) operationalOutingTypesV220 = normalized;
}

function renderAdminMasterTypeOptionsV220() {
  if (!els.adminMasterType) return;
  const selected = els.adminMasterType.value;
  const rows = normalizeStudentOutingTypesV200(adminOutingTypes);
  els.adminMasterType.innerHTML = [
    '<option value="">Semua</option>',
    ...rows.map((type) => `<option value="${escapeHtml(type.type_code)}">${escapeHtml(type.display_name)}</option>`)
  ].join("");
  if (rows.some((type) => type.type_code === selected)) els.adminMasterType.value = selected;
}

function setAdminDepartureAllowedDaysV220(allowedDays) {
  setAdminDaySelectionV220(els.adminDepartureAllowedDays, allowedDays);
}

function setAdminDaySelectionV220(container, allowedDays) {
  if (!container) return;
  const selected = new Set(String(allowedDays || "").split(",").map((day) => day.trim().toUpperCase()));
  container.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.checked = selected.has(input.value);
  });
}

function getAdminSelectedDaysV220(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll('input[type="checkbox"]:checked'))
    .map((input) => input.value);
}

function collectAdminOutingTypeConfigV200() {
  const allowedDays = getAdminSelectedDaysV220(els.adminAllowedDays);
  const departureAllowedDays = getAdminSelectedDaysV220(els.adminDepartureAllowedDays);
  if (!allowedDays.length) {
    throw new Error("Pilih sekurang-kurangnya satu hari dibenarkan.");
  }
  const applicationOpenDate = String(els.adminOpenDateInput.value || "").trim();
  const applicationCloseDate = String(els.adminCloseDateInput.value || "").trim();
  if (applicationOpenDate && applicationCloseDate && applicationCloseDate < applicationOpenDate) {
    throw new Error("Tarikh Permohonan Ditutup tidak boleh lebih awal daripada Tarikh Permohonan Dibuka.");
  }
  const config = {
    type_code: els.adminTypeCodeInput.value.trim().toUpperCase(),
    display_name: els.adminDisplayNameInput.value.trim(),
    description: els.adminDescriptionInput.value.trim(),
    sort_order: Number(els.adminSortOrderInput.value),
    allowed_days: allowedDays.join(","),
    application_open_date: applicationOpenDate,
    application_close_date: applicationCloseDate,
    application_open_time: String(els.adminOpenTimeInput.value || "").trim(),
    application_close_time: String(els.adminCloseTimeInput.value || "").trim(),
    departure_allowed_days: departureAllowedDays.join(","),
    earliest_departure_time: String(els.adminEarliestDepartureTimeInput.value || "").trim(),
    fixed_return_time: String(els.adminFixedReturnTimeInput.value || "").trim()
  };
  getAdminRuleInputMapV200().forEach(([field, input]) => {
    config[field] = Boolean(input.checked);
  });
  if (!adminEditingTypeCode) {
    config.active = els.adminActiveInput.value === "true";
  }
  return config;
}

async function handleAdminTypeSubmitV200(event) {
  event.preventDefault();
  if (els.adminSaveTypeButton.disabled) return;
  if (!els.adminOutingTypeForm.reportValidity()) {
    return;
  }

  let config;
  try {
    config = collectAdminOutingTypeConfigV200();
  } catch (error) {
    setAdminEditorMessageV200(error.message, true);
    return;
  }
  const isEditing = Boolean(adminEditingTypeCode);
  const missingReturnDate = config.same_day_only !== true && config.require_return_date !== true
    ? "\n\n⚠️ \"Tarikh balik\" dan \"Pulang hari sama\" tidak ditanda. Sistem tidak dapat mengira lewat atau menghantar peringatan pulang."
    : "";
  const confirmation = (isEditing
    ? `Simpan perubahan untuk ${adminEditingTypeCode}?`
    : `Tambah jenis outing ${config.type_code}?`) + missingReturnDate;
  if (!await confirmDialogV247(confirmation)) {
    return;
  }

  setAdminEditorBusyV200(true);
  setAdminEditorMessageV200(isEditing ? "Menyimpan perubahan..." : "Menambah jenis outing...");
  try {
    const credentials = buildAdminCredentialPayloadV200();
    if (isEditing) {
      const updateConfig = { ...config };
      delete updateConfig.type_code;
      delete updateConfig.active;
      await apiPost("updateOutingType", {
        ...credentials,
        type_code: adminEditingTypeCode,
        expected_config_version: Number(els.adminConfigVersionInput.value),
        outing_type: updateConfig
      });
    } else {
      await apiPost("createOutingType", {
        ...credentials,
        outing_type: config
      });
    }
    const successMessage = isEditing ? "Jenis outing berjaya dikemas kini." : "Jenis outing berjaya ditambah.";
    closeAdminEditorV200();
    await loadAdminOutingTypesV200();
    setAdminDashboardMessageV200(successMessage);
  } catch (error) {
    if (isAdminConfigConflictV200(error)) {
      closeAdminEditorV200();
      await loadAdminOutingTypesV200();
      setAdminDashboardMessageV200(
        "Konfigurasi telah berubah di tempat lain. Data terkini telah dimuatkan; buka Edit semula.",
        true
      );
    } else {
      setAdminEditorMessageV200(safeAdminApiMessageV200(error, "Konfigurasi gagal disimpan."), true);
    }
  } finally {
    setAdminEditorBusyV200(false);
  }
}

async function handleAdminToggleV200(typeCode, button) {
  const type = adminOutingTypes.find((item) => item.type_code === typeCode);
  if (!type) return;
  const nextActive = type.active !== true;
  const verb = nextActive ? "aktifkan" : "nyahaktifkan";
  if (!await confirmDialogV247(`Pasti mahu ${verb} ${type.display_name}?`)) {
    return;
  }
  button.disabled = true;
  try {
    await apiPost("toggleOutingType", {
      ...buildAdminCredentialPayloadV200(),
      type_code: type.type_code,
      expected_config_version: Number(type.config_version),
      active: nextActive
    });
    await loadAdminOutingTypesV200();
    setAdminDashboardMessageV200(`Jenis outing berjaya di${nextActive ? "aktifkan" : "nyahaktifkan"}.`);
  } catch (error) {
    if (isAdminConfigConflictV200(error)) {
      await loadAdminOutingTypesV200();
      setAdminDashboardMessageV200(
        "Konfigurasi telah berubah di tempat lain. Data terkini telah dimuatkan.",
        true
      );
    } else {
      setAdminDashboardMessageV200(safeAdminApiMessageV200(error, "Status gagal dikemas kini."), true);
    }
  } finally {
    button.disabled = false;
  }
}

function isAdminConfigConflictV200(error) {
  return String(error && error.message || error || "").includes("CONFIG_VERSION_CONFLICT");
}

function safeAdminApiMessageV200(error, fallback) {
  let message = String(error && error.message || fallback || "Ralat Admin.");
  if (adminRuntimeCredential && adminRuntimeCredential.pin) {
    message = message.split(adminRuntimeCredential.pin).join("***");
  }
  return message.slice(0, 300);
}

function setAdminDashboardBusyV200(isBusy) {
  [els.adminRefreshButton, els.adminAddTypeButton].forEach((button) => {
    if (button) button.disabled = Boolean(isBusy);
  });
}

function setAdminEditorBusyV200(isBusy) {
  if (!els.adminSaveTypeButton) return;
  els.adminSaveTypeButton.disabled = Boolean(isBusy);
  els.adminSaveTypeButton.textContent = isBusy ? "Menyimpan..." : "Simpan Jenis Outing";
  globalThis.setButtonLoadingVisualV220?.(els.adminSaveTypeButton, isBusy);
}

function setAdminDashboardMessageV200(message, isError) {
  if (!els.adminDashboardMessage) return;
  els.adminDashboardMessage.textContent = message || "";
  els.adminDashboardMessage.classList.toggle("error", Boolean(isError));
}

function setAdminEditorMessageV200(message, isError) {
  if (!els.adminEditorMessage) return;
  els.adminEditorMessage.textContent = message || "";
  els.adminEditorMessage.classList.toggle("error", Boolean(isError));
}

function getNextAdminSortOrderV200() {
  const highest = adminOutingTypes.reduce((max, type) => Math.max(max, Number(type.sort_order || 0)), 0);
  return highest + 1;
}

function formatAdminDaysV200(value) {
  const labels = {
    AHAD: "Ahad",
    ISNIN: "Isnin",
    SELASA: "Selasa",
    RABU: "Rabu",
    KHAMIS: "Khamis",
    JUMAAT: "Jumaat",
    SABTU: "Sabtu"
  };
  return String(value || "").split(",")
    .map((day) => labels[day.trim().toUpperCase()] || day.trim())
    .filter(Boolean)
    .join(", ") || "-";
}

function formatAdminTimeOnlyV200(value) {
  if (value === null || value === undefined || String(value).trim() === "") {
    return "Tiada masa tetap";
  }

  const normalizedTime = normalizeTimeOnlyValue(value);
  if (!normalizedTime) return "Masa tidak sah";
  const [hours, minutes] = normalizedTime.split(":").map(Number);

  const displayHour = hours % 12 || 12;
  const displayMinutes = String(minutes).padStart(2, "0");
  return `${displayHour}:${displayMinutes} ${getMalayDaypartLabel(hours, minutes)}`;
}

function getMalayDaypartLabel(hour, minute) {
  const totalMinutes = (Number(hour) * 60) + Number(minute || 0);
  if (totalMinutes >= 60 && totalMinutes < 720) return "Pagi";
  if (totalMinutes >= 720 && totalMinutes < 780) return "Tengah Hari";
  if (totalMinutes >= 780 && totalMinutes < 1140) return "Petang";
  return "Malam";
}

function normalizeTimeOnlyValue(value) {
  if (value === null || value === undefined || String(value).trim() === "") return "";
  const text = String(value).trim();
  const timeOnlyMatch = text.match(/^([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d(?:\.\d+)?)?$/);
  if (timeOnlyMatch) {
    return `${timeOnlyMatch[1].padStart(2, "0")}:${timeOnlyMatch[2]}`;
  }

  const isDateObject = Object.prototype.toString.call(value) === "[object Date]";
  const isSheetSentinel = /^1899-12-30T/i.test(text);
  if (!isDateObject && !isSheetSentinel) return "";
  const date = isDateObject ? value : new Date(text);
  if (Number.isNaN(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "Asia/Kuala_Lumpur"
  }).formatToParts(date).reduce((result, part) => {
    if (part.type === "hour" || part.type === "minute") result[part.type] = part.value;
    return result;
  }, {});
  return parts.hour && parts.minute ? `${parts.hour}:${parts.minute}` : "";
}

function setupStudentClassFilter() {
  if (!els.studentClassFilter || els.studentClassFilter.dataset.ready === "1") {
    return;
  }

  els.studentClassFilter.dataset.ready = "1";
  els.studentClassFilter.addEventListener("click", (event) => {
    const button = event.target.closest("[data-student-login-group], [data-student-class]");
    if (!button || !els.studentClassFilter.contains(button)) return;
    selectedStudentLoginClass = button.dataset.studentLoginGroup || button.dataset.studentClass || "A2";
    studentLoginClassInitialized = true;
    renderStudentLoginClassFilter();
    populateStudents();
  });
  renderStudentLoginClassFilter();
}

function renderStudentLoginClassFilter() {
  if (!els.studentClassFilter) {
    return;
  }

  const directoryGroups = Array.isArray(studentLoginDirectoryV240.groups)
    ? studentLoginDirectoryV240.groups.filter((group) => (
      studentLoginDirectoryV240.mode === "legacy" || (Array.isArray(group.students) && group.students.length > 0)
    ))
    : [];
  if (studentLoginDirectoryV240.mode === "dynamic" || directoryGroups.length) {
    els.studentClassFilter.innerHTML = directoryGroups.map((group) => (
      `<button class="student-class-pill" type="button" data-student-login-group="${escapeHtml(group.key)}" aria-pressed="false">${escapeHtml(group.label)}</button>`
    )).join("");
  }
  if (els.studentLoginGroupLabel) {
    els.studentLoginGroupLabel.textContent = studentLoginDirectoryV240.mode === "dynamic" ? "Pilih Kumpulan" : "Pilih Kelas";
  }
  els.studentClassFilter.setAttribute("aria-label", studentLoginDirectoryV240.mode === "dynamic" ? "Pilih kumpulan pelajar" : "Pilih kelas pelajar");
  els.studentClassFilter.querySelectorAll("[data-student-login-group], [data-student-class]").forEach((button) => {
    const key = button.dataset.studentLoginGroup || button.dataset.studentClass;
    const isActive = key === selectedStudentLoginClass;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

function setupClayRoleNav() {
  if (!els.roleGrid) {
    return;
  }

  els.roleGrid.classList.add("clay-role-nav");
  els.roleGrid.querySelectorAll("[data-role-choice]").forEach((button) => {
    button.classList.add("clay-role-button");
    if (!button.hasAttribute("aria-pressed")) button.setAttribute("aria-pressed", "false");
  });

  let monitorButton = els.roleGrid.querySelector('[data-role-choice="monitor"]');
  if (!monitorButton) {
    monitorButton = document.createElement("button");
    monitorButton.className = "role-card clay-role-button";
    monitorButton.type = "button";
    monitorButton.dataset.roleChoice = "monitor";
    monitorButton.innerHTML = '<span class="role-card-icon" aria-hidden="true">◉</span><strong>Pemantauan Semasa</strong><span>Paparan status dan ringkasan semasa.</span>';
    els.roleGrid.appendChild(monitorButton);
  }
  els.monitorNavButton = monitorButton;
  if (monitorButton.dataset.ready !== "1") {
    monitorButton.dataset.ready = "1";
    monitorButton.setAttribute("aria-pressed", "false");
    monitorButton.addEventListener("click", openMonitoringPage);
  }
}

async function removeAdminStudentProfilePhoto(studentId, button) {
  const student = adminStudentsV200.find((item) => item.student_id === studentId);
  if (!student || !student.has_profile_photo) return;
  if (!await confirmDialogV247(`Buang foto profil ${student.nama}? Tindakan ini tidak boleh dibatalkan.`, { tone: "red", okText: "Buang" })) return;
  button.disabled = true;
  try {
    await apiPost("removeStudentProfilePhoto", Object.assign(buildAdminCredentialPayloadV200(), { student_id: studentId }));
    student.has_profile_photo = false;
    student.photo_updated_at = "";
    invalidateProfilePhotoCaches(studentId);
    renderAdminStudentsV200();
    setAdminStudentsMessageV200("Foto profil pelajar telah dibuang.");
  } catch (error) {
    setAdminStudentsMessageV200(error.message || "Foto profil gagal dibuang.", true);
    button.disabled = false;
  }
}

function setupStaffPinFields() {
  if (!els.wardenPinInput) {
    const wardenButton = els.wardenLoginPanel.querySelector('button[type="submit"]');
    const label = document.createElement("label");
    label.setAttribute("for", "wardenPinInput");
    label.textContent = "PIN";
    els.wardenPinInput = document.createElement("input");
    els.wardenPinInput.id = "wardenPinInput";
    els.wardenPinInput.type = "password";
    els.wardenPinInput.inputMode = "numeric";
    els.wardenPinInput.autocomplete = "current-password";
    els.wardenPinInput.placeholder = "PIN Warden / HEP";
    const rememberLabel = document.createElement("label");
    rememberLabel.className = "remember-device";
    els.wardenRememberInput = document.createElement("input");
    els.wardenRememberInput.id = "wardenRememberInput";
    els.wardenRememberInput.type = "checkbox";
    const rememberText = document.createElement("span");
    rememberText.textContent = "Ingat peranti ini";
    rememberLabel.appendChild(els.wardenRememberInput);
    rememberLabel.appendChild(rememberText);
    els.wardenLoginMessage = document.createElement("p");
    els.wardenLoginMessage.className = "form-message";
    els.wardenLoginPanel.insertBefore(label, wardenButton);
    els.wardenLoginPanel.insertBefore(els.wardenPinInput, wardenButton);
    els.wardenLoginPanel.insertBefore(rememberLabel, wardenButton);
    els.wardenLoginPanel.appendChild(els.wardenLoginMessage);
  }

  if (!els.guardPinInput) {
    const guardButton = els.guardLoginPanel.querySelector('button[type="submit"]');
    const label = document.createElement("label");
    label.setAttribute("for", "guardPinInput");
    label.textContent = "PIN";
    els.guardPinInput = document.createElement("input");
    els.guardPinInput.id = "guardPinInput";
    els.guardPinInput.type = "password";
    els.guardPinInput.inputMode = "numeric";
    els.guardPinInput.autocomplete = "current-password";
    els.guardPinInput.placeholder = "PIN Guard";
    const rememberLabel = document.createElement("label");
    rememberLabel.className = "remember-device";
    els.guardRememberInput = document.createElement("input");
    els.guardRememberInput.id = "guardRememberInput";
    els.guardRememberInput.type = "checkbox";
    const rememberText = document.createElement("span");
    rememberText.textContent = "Ingat peranti ini";
    rememberLabel.appendChild(els.guardRememberInput);
    rememberLabel.appendChild(rememberText);
    els.guardLoginMessage = document.createElement("p");
    els.guardLoginMessage.className = "form-message";
    els.guardLoginPanel.insertBefore(label, guardButton);
    els.guardLoginPanel.insertBefore(els.guardPinInput, guardButton);
    els.guardLoginPanel.insertBefore(rememberLabel, guardButton);
    els.guardLoginPanel.appendChild(els.guardLoginMessage);
  }
}

function setupMonitoringPanel() {
  const panel = document.querySelector("#publicMonitoringPanel");
  if (!panel || panel.dataset.ready === "1") {
    return;
  }
  panel.dataset.ready = "1";
  els.publicMonitoringPanel = panel;
  els.monitorRefreshButton = panel.querySelector("#monitorRefreshButton");
  els.monitorLastUpdated = panel.querySelector("#monitorLastUpdated");
  els.monitorLoading = panel.querySelector("#monitorLoading");
  els.monitorSummary = panel.querySelector("#monitorSummary");
  els.publicCurrentHostelKpis = panel.querySelector("#publicCurrentHostelKpis");
  els.publicCurrentHostelGroups = panel.querySelector("#publicCurrentHostelGroups");
  els.monitorNamePanel = panel.querySelector("#monitorNamePanel");
  els.monitorNameList = panel.querySelector("#monitorNameList");
  els.monitorRefreshButton.addEventListener("click", refreshMonitoringRecords);
}

function setupStatisticsPanel() {
  const panel = els.adminStatisticsPanel;
  if (!panel || panel.dataset.ready === "1") {
    return;
  }
  panel.dataset.ready = "1";
  els.statsMonthSelect = panel.querySelector("#statsMonthSelect");
  els.statsYearSelect = panel.querySelector("#statsYearSelect");
  els.statsClassSelect = panel.querySelector("#statsClassSelect");
  els.statsGenerateButton = panel.querySelector("#statsGenerateButton");
  els.statsRefreshButton = panel.querySelector("#statsRefreshButton");
  els.statsSummary = panel.querySelector("#statsSummary");
  els.statsPrivacyMessage = panel.querySelector("#statsPrivacyMessage");
  els.statsLeaderboard = panel.querySelector("#statsLeaderboard");
  els.statsClassSummary = panel.querySelector("#statsClassSummary");
  els.statsTypeSummary = panel.querySelector("#statsTypeSummary");
  els.statsStatusSummary = panel.querySelector("#statsStatusSummary");
  els.statsGenerateButton.addEventListener("click", loadStatistics);
  els.statsRefreshButton.addEventListener("click", loadStatistics);
  setStatisticsYearOptions();
}

function setButtonLoadingVisualV220(button, isLoading) {
  if (!button) return;
  const active = Boolean(isLoading);
  if (button.classList && typeof button.classList.toggle === "function") {
    button.classList.toggle("has-loading-indicator", active);
  }
  if (active && typeof button.setAttribute === "function") {
    button.setAttribute("aria-busy", "true");
  } else if (!active && typeof button.removeAttribute === "function") {
    button.removeAttribute("aria-busy");
  }
}

function setLoginFormSubmittingV211(form, isSubmitting, loadingText) {
  if (!form) return false;
  const button = form.querySelector('button[type="submit"]');
  if (isSubmitting) {
    if (form.dataset.submitting === "1" || !button || button.disabled) return false;
    form.dataset.submitting = "1";
    button.dataset.idleText = button.textContent;
    button.disabled = true;
    button.textContent = loadingText;
    globalThis.setButtonLoadingVisualV220?.(button, true);
    return true;
  }
  delete form.dataset.submitting;
  if (button) {
    button.disabled = false;
    button.textContent = button.dataset.idleText || button.textContent;
    globalThis.setButtonLoadingVisualV220?.(button, false);
    delete button.dataset.idleText;
  }
  return true;
}

let authLoadingSequenceV220 = 0;
let activeAuthLoadingTokenV220 = 0;

function showAuthLoadingV220(role, isRestore) {
  const roleNames = { student: "Pelajar", warden: "Warden", guard: "Guard", admin: "Admin" };
  const roleName = roleNames[String(role || "").toLowerCase()] || "Pengguna";
  const token = ++authLoadingSequenceV220;
  activeAuthLoadingTokenV220 = token;
  if (els.authLoadingTitle) {
    els.authLoadingTitle.textContent = isRestore ? `Memulihkan sesi ${roleName}...` : "Sedang log masuk...";
  }
  if (els.authLoadingDetail) {
    els.authLoadingDetail.textContent = "Mengesahkan akses dan memuatkan paparan";
  }
  if (els.authLoading) els.authLoading.hidden = false;
  return token;
}

function hideAuthLoadingV220(token) {
  if (token && token !== activeAuthLoadingTokenV220) return;
  activeAuthLoadingTokenV220 = 0;
  if (els.authLoading) els.authLoading.hidden = true;
}

function isSafeEnterSubmitTargetV211(target) {
  if (!target || target.isContentEditable) return false;
  const tagName = String(target.tagName || "").toUpperCase();
  if (tagName === "TEXTAREA" || tagName === "BUTTON") return false;
  if (tagName === "SELECT") return true;
  if (tagName !== "INPUT") return false;
  return ["button", "checkbox", "color", "file", "radio", "range", "reset", "submit"].indexOf(String(target.type || "text").toLowerCase()) === -1;
}

function handleScopedFormEnterV211(event) {
  if (event.key !== "Enter" || event.defaultPrevented || event.isComposing) return;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (!isSafeEnterSubmitTargetV211(event.target)) return;
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  if (!button || button.disabled || form.dataset.submitting === "1") {
    event.preventDefault();
    return;
  }
  if (form === els.adminStaffForm && adminEditingStaffV210 && els.adminStaffPin.value.trim()) {
    event.preventDefault();
    els.adminStaffEditorMessage.textContent = "Gunakan butang Simpan Staff untuk mengesahkan reset PIN.";
    return;
  }
  event.preventDefault();
  if (typeof form.requestSubmit === "function") {
    form.requestSubmit(button);
  } else {
    button.click();
  }
}

function setupScopedEnterSubmissionV211() {
  [
    els.studentLoginPanel,
    els.wardenLoginPanel,
    els.guardLoginPanel,
    els.adminLoginPanel,
    els.adminStudentForm,
    els.adminStaffForm,
    els.adminOutingTypeForm,
    els.adminAnnouncementForm
  ].forEach((form) => {
    if (!form || form.dataset.enterSubmitReady === "1") return;
    form.dataset.enterSubmitReady = "1";
    form.addEventListener("keydown", handleScopedFormEnterV211);
  });
}

async function handleStudentLoginSubmitV211(event) {
  event.preventDefault();
  if (!setLoginFormSubmittingV211(els.studentLoginPanel, true, "Mengesahkan...")) return;
  const authLoadingToken = showAuthLoadingV220("student", false);
  try {
  const selectedStudent = students.find((item) => item.id === els.studentLoginSelect.value);
  const enteredMatric = els.matricInput.value.trim().toUpperCase();

  if (isLiveMode) {
    try {
      const student = await apiPost("loginStudent", {
        student_id: selectedStudent ? selectedStudent.id : "",
        no_matrik: enteredMatric
      });
      const mappedStudent = mapLiveStudent(student);
      rememberSessionIfRequested("student", mappedStudent, els.studentRememberInput);
      startStudentSession(mappedStudent);
    } catch (error) {
      els.studentLoginMessage.textContent = error.message;
      showError(error.message, "Log Masuk Gagal");
    }
    return;
  }

  if (!selectedStudent || selectedStudent.no_matrik !== enteredMatric) {
    const message = "Nama pelajar dan nombor matrik tidak sepadan.";
    els.studentLoginMessage.textContent = message;
    showError(message, "Log Masuk Gagal");
    return;
  }

  rememberSessionIfRequested("student", selectedStudent, els.studentRememberInput);
  startStudentSession(selectedStudent);
  } finally {
    setLoginFormSubmittingV211(els.studentLoginPanel, false);
    hideAuthLoadingV220(authLoadingToken);
  }
}

els.studentLoginPanel.addEventListener("submit", handleStudentLoginSubmitV211);

async function handleWardenLoginSubmitV211(event) {
  event.preventDefault();
  if (!setLoginFormSubmittingV211(els.wardenLoginPanel, true, "Mengesahkan...")) return;
  const authLoadingToken = showAuthLoadingV220("warden", false);
  try {
  const name = els.wardenSelect.value;
  const pin = els.wardenPinInput ? els.wardenPinInput.value.trim() : "";
  if (els.wardenLoginMessage) els.wardenLoginMessage.textContent = "";

  if (isLiveMode) {
    try {
      const warden = await apiPost("loginWarden", { nama_warden: name, pin });
      const runtimeWarden = mapLiveStaffSessionUser("warden", warden, name, pin);
      clearStaffLoginSuccessFeedback();
      startSession("warden", runtimeWarden);
      rememberSessionIfRequested("warden", runtimeWarden, els.wardenRememberInput);
    } catch (error) {
      if (currentSession && currentSession.role === "warden") {
        clearStaffLoginSuccessFeedback();
        return;
      }
      const message = "Nama warden atau PIN tidak sah.";
      if (els.wardenLoginMessage) els.wardenLoginMessage.textContent = message;
      showError(message, "PIN Tidak Sah");
    }
    return;
  }

  if (pin && pin !== "949494") {
    const message = "Nama warden atau PIN tidak sah.";
    if (els.wardenLoginMessage) els.wardenLoginMessage.textContent = message;
    showError(message, "PIN Tidak Sah");
    return;
  }

  const mockWarden = { name, nama_warden: name, pin, staffRole: "WARDEN" };
  clearStaffLoginSuccessFeedback();
  rememberSessionIfRequested("warden", mockWarden, els.wardenRememberInput);
  startSession("warden", mockWarden);
  } finally {
    setLoginFormSubmittingV211(els.wardenLoginPanel, false);
    hideAuthLoadingV220(authLoadingToken);
  }
}

els.wardenLoginPanel.addEventListener("submit", handleWardenLoginSubmitV211);

async function handleGuardLoginSubmitV211(event) {
  event.preventDefault();
  if (!setLoginFormSubmittingV211(els.guardLoginPanel, true, "Mengesahkan...")) return;
  const authLoadingToken = showAuthLoadingV220("guard", false);
  try {
  const name = els.guardSelect.value;
  const pin = els.guardPinInput ? els.guardPinInput.value.trim() : "";
  if (els.guardLoginMessage) els.guardLoginMessage.textContent = "";

  if (isLiveMode) {
    try {
      const guard = await apiPost("loginGuard", { nama_guard: name, pin });
      const runtimeGuard = mapLiveStaffSessionUser("guard", guard, name, pin);
      clearStaffLoginSuccessFeedback();
      startSession("guard", runtimeGuard);
      rememberSessionIfRequested("guard", runtimeGuard, els.guardRememberInput);
    } catch (error) {
      if (currentSession && currentSession.role === "guard") {
        clearStaffLoginSuccessFeedback();
        return;
      }
      const message = "Nama guard atau PIN tidak sah.";
      if (els.guardLoginMessage) els.guardLoginMessage.textContent = message;
      showError(message, "PIN Tidak Sah");
    }
    return;
  }

  if (pin && pin !== "949494") {
    const message = "Nama guard atau PIN tidak sah.";
    if (els.guardLoginMessage) els.guardLoginMessage.textContent = message;
    showError(message, "PIN Tidak Sah");
    return;
  }

  const mockGuard = { name, nama_guard: name, pin };
  clearStaffLoginSuccessFeedback();
  rememberSessionIfRequested("guard", mockGuard, els.guardRememberInput);
  startSession("guard", mockGuard);
  } finally {
    setLoginFormSubmittingV211(els.guardLoginPanel, false);
    hideAuthLoadingV220(authLoadingToken);
  }
}

els.guardLoginPanel.addEventListener("submit", handleGuardLoginSubmitV211);

els.logoutButton.addEventListener("click", () => {
  hideAuthLoadingV220();
  closeProfilePhotoSourceChooser();
  closeProfilePhotoPreview();
  clearSavedSession();
  stopWardenAutoRefresh();
  stopStudentAutoRefresh();
  stopGuardAutoRefresh();
  stopMonitoringAutoRefresh();
  resetGuardSearchV18();
  currentSession = null;
  staffCurrentHostelRosterV240 = null;
  clearAnnouncementBannerV1();
  clearProfilePhotoSessionCaches();
  els.appWorkspace.classList.remove("active");
  els.accessScreen.classList.remove("hidden");
  hideLoginPanels();
  els.studentLoginMessage.textContent = "";
  updateFooterActionsVisibility();
  showInfo("Anda telah log keluar.");
});

document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.classList.contains("hidden")) {
      return;
    }

    document.querySelectorAll(".tab-button").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    button.classList.add("active");
    document.querySelector(`#${button.dataset.tab}`).classList.add("active");
  });
});

function buildMockAdminStudentsV200() {
  return [
    { student_id: "A2-MOCK-001", no_matrik: "00120001", nama: "Pelajar Mock A2", email: "a2.mock@example.test", no_tel: "0123456789", kelas: "A2", jantina: "Lelaki", status: "AKTIF", catatan: "" },
    { student_id: "A3-MOCK-001", no_matrik: "00130001", nama: "Pelajar Mock A3", email: "", no_tel: "", kelas: "A3", jantina: "Perempuan", status: "AKTIF", catatan: "" },
    { student_id: "LI-MOCK-001", no_matrik: "00009001", nama: "Pelajar Latihan Industri Mock", email: "li.mock@example.test", no_tel: "01100009001", kelas: "LI", institution_code: "UMK", jantina: "Perempuan", status: "AKTIF", catatan: "Untuk QA local sahaja" },
    { student_id: "LI-MOCK-002", no_matrik: "00009002", nama: "Pelajar LI Tidak Aktif", email: "", no_tel: "", kelas: "LI", institution_code: "UPM", jantina: "Lelaki", status: "TIDAK AKTIF", catatan: "" }
  ];
}

function buildMockAdminStudentGroupsV240() {
  return [
    { group_code: "A2", display_name: "A2", institution_required: false, active: true, sort_order: 10, config_version: 1 },
    { group_code: "A3", display_name: "A3", institution_required: false, active: true, sort_order: 20, config_version: 1 },
    { group_code: "LI", display_name: "LI", institution_required: true, active: true, sort_order: 30, config_version: 1 }
  ];
}

function buildMockAdminLiInstitutionsV240() {
  return [
    { institution_code: "UMK", display_name: "UMK", active: true, sort_order: 10, config_version: 1 },
    { institution_code: "UPM", display_name: "UPM", active: true, sort_order: 20, config_version: 1 }
  ];
}

function buildMockAdminOutingTypesV200() {
  const timestamp = "2026-08-03T08:00:00.000Z";
  const allDays = "AHAD,ISNIN,SELASA,RABU,KHAMIS,JUMAAT,SABTU";
  const common = {
    active: true,
    application_open_date: "",
    application_close_date: "",
    application_open_time: "",
    application_close_time: "",
    departure_allowed_days: "",
    earliest_departure_time: "",
    fixed_return_time: "",
    same_day_only: false,
    require_leave_date: false,
    require_return_date: false,
    require_return_time: false,
    require_departure_time: false,
    require_guardian_phone: false,
    require_guardian_relation: false,
    require_emergency_reason: false,
    require_purpose: true,
    require_location: true,
    require_vehicle: true,
    require_warden_approval: true,
    require_selfie: true,
    config_version: 1,
    created_at: timestamp,
    created_by: "MOCK-SETUP",
    updated_at: timestamp,
    updated_by: "MOCK-SETUP"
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
      same_day_only: true
    },
    {
      ...common,
      type_code: REQUEST_TYPE.weekend,
      display_name: "Outing Sabtu / Ahad",
      description: "Outing hujung minggu dan pulang pada hari yang sama.",
      sort_order: 2,
      allowed_days: "SABTU,AHAD",
      fixed_return_time: "22:00",
      same_day_only: true,
      require_leave_date: true,
      require_return_date: true,
      require_return_time: true
    },
    {
      ...common,
      type_code: REQUEST_TYPE.emergency,
      display_name: "Kecemasan",
      description: "Permohonan kecemasan dengan sebab wajib diisi.",
      sort_order: 3,
      allowed_days: allDays,
      fixed_return_time: "22:00",
      same_day_only: true,
      require_emergency_reason: true
    },
    {
      ...common,
      type_code: REQUEST_TYPE.overnight,
      display_name: "Pulang Bermalam",
      description: "Pulang bermalam dengan tarikh, masa pulang dan maklumat waris.",
      sort_order: 4,
      allowed_days: allDays,
      departure_allowed_days: "JUMAAT",
      require_return_date: true,
      require_return_time: true,
      require_guardian_phone: true,
      require_guardian_relation: true
    },
    {
      ...common,
      type_code: REQUEST_TYPE.semester,
      display_name: "Cuti Semester",
      description: "Contoh konfigurasi tidak aktif untuk QA toggle.",
      active: false,
      sort_order: 5,
      allowed_days: allDays,
      require_return_date: true,
      require_return_time: true,
      require_guardian_phone: true,
      require_guardian_relation: true
    }
  ];
}

function buildLegacyStudentOutingTypesV200() {
  return buildMockAdminOutingTypesV200().map((type) => {
    const {
      config_version,
      created_at,
      created_by,
      updated_at,
      updated_by,
      ...publicType
    } = type;
    return {
      ...publicType,
      active: true,
      departure_allowed_days: "",
      earliest_departure_time: ""
    };
  });
}

async function mockPublicOutingTypesV200() {
  if (!ALLOW_MOCK_MODE) {
    throw new Error("Mock public config tidak tersedia dalam live mode.");
  }
  await delay(250);
  const scenario = new URLSearchParams(window.location.search).get("mockOutingTypes");
  if (mockPublicOutingTypesErrorPendingV200) {
    mockPublicOutingTypesErrorPendingV200 = false;
    throw new Error("Ralat mock konfigurasi sekali sahaja.");
  }
  if (scenario === "empty") {
    return [];
  }
  const publicRows = mockAdminOutingTypesV200
    .filter((type) => type.active === true)
    .map((type) => {
      const {
        active,
        config_version,
        created_at,
        created_by,
        updated_at,
        updated_by,
        ...publicType
      } = type;
      return publicType;
    });
  if (scenario === "optional") {
    return [{
      ...publicRows[0],
      display_name: "Outing Tanpa Medan Wajib (QA)",
      require_leave_date: false,
      require_return_date: false,
      require_return_time: false,
      require_guardian_phone: false,
      require_guardian_relation: false,
      require_emergency_reason: false,
      require_purpose: false,
      require_location: false,
      require_vehicle: false,
      same_day_only: false,
      fixed_return_time: ""
    }];
  }
  return publicRows;
}

async function mockAdminApiPostV200(action, payload) {
  if (!ALLOW_MOCK_MODE || !MOCK_ADMIN_QA || !MOCK_ADMIN_ACTIONS_V200.has(action)) {
    throw new Error("Mock Admin tidak tersedia dalam live mode.");
  }
  await delay(250);
  const request = payload || {};
  if (action === "getAnnouncementBanner" && String(request.role || "").toLowerCase() !== "admin") {
    const viewerRole = String(request.role || "").trim().toLowerCase();
    if (["student", "warden", "guard"].indexOf(viewerRole) === -1) {
      throw new Error("Akses sesi diperlukan.");
    }
    return mockAnnouncementBannerV1.active && mockAnnouncementBannerV1.text
      ? cloneMockAdminValueV200({
        active: true,
        important: mockAnnouncementBannerV1.important,
        text: mockAnnouncementBannerV1.text,
        updated_at: mockAnnouncementBannerV1.updated_at
      })
      : { active: false };
  }
  const identity = String(request.admin_id || request.nama_admin || "").trim().toUpperCase();
  const validIdentity = identity === MOCK_ADMIN_QA.admin_id
    || identity === MOCK_ADMIN_QA.nama_admin.toUpperCase();
  const validPin = String(request.pin || "") === MOCK_ADMIN_QA.pin;
  if (!validIdentity || !validPin) {
    throw new Error("ID atau nama Admin atau PIN tidak sah.");
  }
  if (action === "loginAdmin") {
    return {
      admin_id: MOCK_ADMIN_QA.admin_id,
      nama_admin: MOCK_ADMIN_QA.nama_admin,
      status: "AKTIF"
    };
  }
  if (action === "getNoGuardDepartureConfig") {
    return { enabled: mockNoGuardDepartureEnabled };
  }
  if (action === "updateNoGuardDepartureConfig") {
    if (typeof request.enabled !== "boolean") throw new Error("enabled mesti boolean.");
    mockNoGuardDepartureEnabled = request.enabled;
    return { enabled: mockNoGuardDepartureEnabled };
  }
  if (action === "getAdminStudentMovementTrace") {
    const student = mockAdminStudentsV200.find((row) => row.student_id === request.student_id);
    if (!student) throw new Error("student_id tidak sah.");
    const start = request.start_date, end = request.end_date;
    if (![start, end].every((v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v)) && new Date(v).toISOString().slice(0,10) === v) || end < start || (Date.parse(end)-Date.parse(start))/86400000 > 365) throw new Error("Tempoh tidak sah.");
    return { student: { student_id: student.student_id, name: student.nama, class: student.kelas }, period: { start_date: start, end_date: end }, generated_at: new Date().toISOString(), summary: { total_records: 0, completed_outings: 0, total_duration_minutes: 0, total_duration_label: "0 minit" }, records: [] };
  }
  if (action === "getAdminIndividualStats") {
    return buildMockAdminIndividualStatsV200(request);
  }
  if (action === "getAnnouncementBanner") {
    return mockAnnouncementBannerV1.active && mockAnnouncementBannerV1.text
      ? cloneMockAdminValueV200({
        active: true,
        important: mockAnnouncementBannerV1.important,
        text: mockAnnouncementBannerV1.text,
        updated_at: mockAnnouncementBannerV1.updated_at
      })
      : { active: false };
  }
  if (action === "getAnnouncementBannerAdmin") {
    return cloneMockAdminValueV200(mockAnnouncementBannerV1);
  }
  if (action === "updateAnnouncementBanner") {
    const text = String(request.text || "").trim();
    if (typeof request.active !== "boolean" || typeof request.important !== "boolean") {
      throw new Error("Status banner tidak sah.");
    }
    if (request.active && !text) throw new Error("Teks pengumuman diperlukan apabila banner aktif.");
    if (text.length > 500) throw new Error("Teks pengumuman tidak boleh melebihi 500 aksara.");
    mockAnnouncementBannerV1 = {
      text,
      active: request.active,
      important: request.important,
      updated_at: new Date().toISOString(),
      updated_by: MOCK_ADMIN_QA.admin_id
    };
    return cloneMockAdminValueV200(mockAnnouncementBannerV1);
  }
  if (action === "getOutingConfigReadiness") {
    return {
      config_mode: "LEGACY",
      config_mode_label: "Legacy (Production)",
      ready: true,
      readiness_label: "Ready",
      active_type_count: mockAdminOutingTypesV200.filter((type) => type.active === true).length,
      reasons: [],
      checked_at: new Date().toISOString()
    };
  }
  if (action === "getAdminMonitoring") {
    return { generated_at: new Date().toISOString(), kpis: { pending: 0, approved: 0, out: 0, not_returned: 0, late: 0, emergency: 0 }, records: [] };
  }
  if (action === "searchAdminMasterRecords") {
    return { generated_at: new Date().toISOString(), page: Number(request.page || 1), page_size: 50, total: 0, total_pages: 1, records: [] };
  }
  if (action === "getAdminStaff") return cloneMockAdminValueV200(mockAdminStaffV210);
  if (action === "createStaff") {
    const staff = { ...request.staff, pin_configured: Boolean(request.staff && request.staff.pin) }; delete staff.pin; mockAdminStaffV210.push(staff); return cloneMockAdminValueV200(staff);
  }
  if (action === "updateStaff") {
    const index = mockAdminStaffV210.findIndex((staff) => staff.role === request.role && staff.staff_id === request.staff_id);
    if (index < 0) throw new Error("Staff tidak ditemui.");
    mockAdminStaffV210[index] = { ...mockAdminStaffV210[index], ...request.staff, pin_configured: mockAdminStaffV210[index].pin_configured || Boolean(request.staff.pin) }; delete mockAdminStaffV210[index].pin; return cloneMockAdminValueV200(mockAdminStaffV210[index]);
  }
  if (action === "toggleStaffStatus") {
    const staff = mockAdminStaffV210.find((item) => item.role === request.role && item.staff_id === request.staff_id); if (!staff) throw new Error("Staff tidak ditemui."); staff.status = request.active ? "Aktif" : "Tidak Aktif"; return cloneMockAdminValueV200(staff);
  }
  if (action === "getStudentGroupConfigReadiness") {
    return {
      ready: true,
      foundation_ready: true,
      migration_ready: true,
      migration_needed: false,
      enabled: mockStudentGroupConfigEnabledV240,
      mode: mockStudentGroupConfigEnabledV240 ? "CONFIG_ENABLED" : "LEGACY_SAFE",
      operational_state: "READY_FOR_DYNAMIC_LOGIN",
      ready_for_dynamic_login: true,
      counts: { student_groups: mockAdminStudentGroupsV240.length, li_institutions: mockAdminLiInstitutionsV240.length },
      issues: [],
      migration_issues: []
    };
  }
  if (action === "setStudentGroupConfigEnabled") {
    if (typeof request.enabled !== "boolean") throw new Error("enabled mesti boolean.");
    if (request.enabled && request.confirm_enable !== true) throw new Error("Pengesahan pengaktifan diperlukan.");
    mockStudentGroupConfigEnabledV240 = request.enabled;
    return {
      enabled: mockStudentGroupConfigEnabledV240,
      changed: true,
      mode: mockStudentGroupConfigEnabledV240 ? "dynamic" : "legacy",
      operational_state: "READY_FOR_DYNAMIC_LOGIN",
      audit_logged: true
    };
  }
  if (action === "runStudentInstitutionMigration") {
    if (request.mode === "apply" && (request.dryRun !== false || request.confirm_apply !== true)) {
      throw new Error("Pengesahan apply diperlukan.");
    }
    return {
      dry_run: request.mode !== "apply",
      rows_proposed: 0,
      rows_existing: 0,
      rows_written: 0,
      unmatched: 0,
      conflicts: 0,
      can_apply: request.mode !== "apply",
      lock_acquired: request.mode === "apply",
      audit_logged: false,
      verification: { verified: true, counts: {} }
    };
  }
  if (action === "getAdminStudentGroups") return cloneMockAdminValueV200(mockAdminStudentGroupsV240);
  if (action === "getAdminLiInstitutions") return cloneMockAdminValueV200(mockAdminLiInstitutionsV240);
  if (action === "createStudentGroup") {
    const input = request.student_group || {};
    const code = String(input.group_code || request.group_code || "").trim().toUpperCase();
    if (!code || mockAdminStudentGroupsV240.some((item) => item.group_code === code)) throw new Error(code ? "group_code telah wujud." : "group_code diperlukan.");
    const created = { ...input, group_code: code, active: input.active === true, config_version: 1 };
    mockAdminStudentGroupsV240.push(created);
    return cloneMockAdminValueV200(created);
  }
  if (action === "createLiInstitution") {
    const input = request.li_institution || {};
    const code = String(input.institution_code || request.institution_code || "").trim().toUpperCase();
    if (!code || mockAdminLiInstitutionsV240.some((item) => item.institution_code === code)) throw new Error(code ? "institution_code telah wujud." : "institution_code diperlukan.");
    const created = { ...input, institution_code: code, active: input.active === true, config_version: 1 };
    mockAdminLiInstitutionsV240.push(created);
    return cloneMockAdminValueV200(created);
  }
  if (["updateStudentGroup", "toggleStudentGroupStatus"].includes(action)) {
    const current = mockAdminStudentGroupsV240.find((item) => item.group_code === String(request.group_code || "").toUpperCase());
    if (!current) throw new Error("Kumpulan tidak ditemui.");
    if (Number(request.expected_config_version) !== current.config_version) throw new Error("CONFIG_VERSION_CONFLICT");
    if (action === "updateStudentGroup") Object.assign(current, request.student_group || {}, { group_code: current.group_code });
    else current.active = request.active === true;
    current.config_version += 1;
    return cloneMockAdminValueV200(current);
  }
  if (["updateLiInstitution", "toggleLiInstitutionStatus"].includes(action)) {
    const current = mockAdminLiInstitutionsV240.find((item) => item.institution_code === String(request.institution_code || "").toUpperCase());
    if (!current) throw new Error("Institusi tidak ditemui.");
    if (Number(request.expected_config_version) !== current.config_version) throw new Error("CONFIG_VERSION_CONFLICT");
    if (action === "updateLiInstitution") Object.assign(current, request.li_institution || {}, { institution_code: current.institution_code });
    else current.active = request.active === true;
    current.config_version += 1;
    return cloneMockAdminValueV200(current);
  }
  if (action === "getAdminStudents") {
    return cloneMockAdminValueV200(mockAdminStudentsV200);
  }
  if (action === "getStudentProfilePhotos") {
    return { photos: [] };
  }
  if (action === "removeStudentProfilePhoto") {
    const student = mockAdminStudentsV200.find((item) => item.student_id === String(request.student_id || ""));
    if (!student) throw new Error("Pelajar tidak ditemui.");
    student.has_profile_photo = false;
    student.photo_updated_at = "";
    return { student_id: student.student_id, has_profile_photo: false, photo_updated_at: "" };
  }

  if (action === "createStudent") {
    const student = normalizeAdminStudentV200(payload && payload.student);
    if (!student.student_id || !student.no_matrik || !student.nama) {
      throw new Error("ID pelajar, no. matrik dan nama diperlukan.");
    }
    if (mockAdminStudentsV200.some((item) => item.student_id.toUpperCase() === student.student_id.toUpperCase())) {
      throw new Error("student_id telah wujud.");
    }
    if (mockAdminStudentsV200.some((item) => item.no_matrik.toUpperCase() === student.no_matrik.toUpperCase())) {
      throw new Error("No. matrik telah digunakan.");
    }
    student.status = student.status || "AKTIF";
    mockAdminStudentsV200.push(student);
    return cloneMockAdminValueV200(student);
  }

  if (action === "updateStudent") {
    const immutableId = String(payload && payload.student_id || "").trim();
    const index = mockAdminStudentsV200.findIndex((item) => item.student_id === immutableId);
    if (index < 0) throw new Error("Pelajar tidak ditemui.");
    const student = normalizeAdminStudentV200(payload && payload.student);
    if (student.student_id && student.student_id !== immutableId) throw new Error("student_id tidak boleh diubah.");
    if (mockAdminStudentsV200.some((item, itemIndex) => itemIndex !== index && item.no_matrik.toUpperCase() === student.no_matrik.toUpperCase())) {
      throw new Error("No. matrik telah digunakan.");
    }
    mockAdminStudentsV200[index] = Object.assign({}, mockAdminStudentsV200[index], student, { student_id: immutableId });
    return cloneMockAdminValueV200(mockAdminStudentsV200[index]);
  }

  if (action === "toggleStudentStatus") {
    const studentId = String(payload && payload.student_id || "").trim();
    const student = mockAdminStudentsV200.find((item) => item.student_id === studentId);
    if (!student) throw new Error("Pelajar tidak ditemui.");
    if (typeof payload.active !== "boolean") throw new Error("Status pelajar tidak sah.");
    student.status = payload.active ? "AKTIF" : "TIDAK AKTIF";
    return cloneMockAdminValueV200(student);
  }

  if (action === "getAdminOutingTypes") {
    if (mockAdminReadErrorPendingV200) {
      mockAdminReadErrorPendingV200 = false;
      throw new Error("Ralat mock sekali sahaja. Tekan Cuba Lagi.");
    }
    return cloneMockAdminValueV200(mockAdminOutingTypesV200);
  }

  const timestamp = new Date().toISOString();
  const typeCode = String(request.type_code || request.outing_type && request.outing_type.type_code || "")
    .trim()
    .toUpperCase();
  const existingIndex = mockAdminOutingTypesV200.findIndex((item) => item.type_code === typeCode);

  if (action === "createOutingType") {
    if (!typeCode || existingIndex !== -1) {
      throw new Error(existingIndex !== -1 ? "type_code telah wujud." : "type_code diperlukan.");
    }
    const created = {
      ...cloneMockAdminValueV200(request.outing_type || {}),
      type_code: typeCode,
      active: request.outing_type && request.outing_type.active === true,
      config_version: 1,
      created_at: timestamp,
      created_by: MOCK_ADMIN_QA.admin_id,
      updated_at: timestamp,
      updated_by: MOCK_ADMIN_QA.admin_id
    };
    mockAdminOutingTypesV200.push(created);
    return cloneMockAdminValueV200(created);
  }

  if (existingIndex === -1) {
    throw new Error("Jenis outing tidak ditemui.");
  }
  const current = mockAdminOutingTypesV200[existingIndex];
  if (mockAdminConflictPendingV200) {
    mockAdminConflictPendingV200 = false;
    current.config_version += 1;
    current.updated_at = timestamp;
    current.updated_by = "MOCK-CONCURRENT-ADMIN";
    throw new Error("CONFIG_VERSION_CONFLICT: konfigurasi mock telah berubah.");
  }
  if (Number(request.expected_config_version) !== Number(current.config_version)) {
    throw new Error("CONFIG_VERSION_CONFLICT: muat semula konfigurasi terkini.");
  }

  if (action === "updateOutingType") {
    const updated = {
      ...current,
      ...cloneMockAdminValueV200(request.outing_type || {}),
      type_code: current.type_code,
      active: current.active,
      config_version: current.config_version + 1,
      created_at: current.created_at,
      created_by: current.created_by,
      updated_at: timestamp,
      updated_by: MOCK_ADMIN_QA.admin_id
    };
    mockAdminOutingTypesV200[existingIndex] = updated;
    return cloneMockAdminValueV200(updated);
  }

  const toggled = {
    ...current,
    active: request.active === true,
    config_version: current.config_version + 1,
    updated_at: timestamp,
    updated_by: MOCK_ADMIN_QA.admin_id
  };
  mockAdminOutingTypesV200[existingIndex] = toggled;
  return cloneMockAdminValueV200(toggled);
}

function cloneMockAdminValueV200(value) {
  return JSON.parse(JSON.stringify(value));
}

function apiGet(action) {
  return apiGetWithParams(action);
}

function apiGetWithParams(action, params = {}) {
  if (ALLOW_MOCK_MODE && action === "getOutingTypes") {
    return Promise.resolve(mockPublicOutingTypesV200());
  }
  if (ALLOW_MOCK_MODE && action === "getStudentLoginDirectory") {
    return Promise.resolve(buildMockStudentLoginDirectoryV240());
  }
  const normalizedParams = normalizeApiGetParamsV19(params);
  const requestKey = getApiGetInFlightKeyV19(action, normalizedParams);
  const pendingRequest = inFlightApiGetsV19.get(requestKey);
  if (pendingRequest) return pendingRequest;

  const searchParams = new URLSearchParams({ action });
  normalizedParams.forEach(([key, value]) => searchParams.set(key, value));
  const request = fetchApiGetWithRetry(action, searchParams);
  inFlightApiGetsV19.set(requestKey, request);
  const clearRequest = () => {
    if (inFlightApiGetsV19.get(requestKey) === request) inFlightApiGetsV19.delete(requestKey);
  };
  request.then(clearRequest, clearRequest);
  return request;
}

function normalizeApiGetParamsV19(params) {
  return Object.keys(params || {})
    .filter((key) => key !== "_ts" && params[key] !== undefined && params[key] !== null && params[key] !== "")
    .sort()
    .map((key) => [key, String(params[key])]);
}

function getApiGetInFlightKeyV19(action, normalizedParams) {
  return JSON.stringify([String(action || ""), normalizedParams || []]);
}

function getLiveGetRetryDelayV19() {
  const range = LIVE_GET_RETRY_MAX_DELAY_MS_V19 - LIVE_GET_RETRY_MIN_DELAY_MS_V19 + 1;
  return LIVE_GET_RETRY_MIN_DELAY_MS_V19 + Math.floor(Math.random() * range);
}

async function fetchApiGetWithRetry(action, searchParams) {
  let lastError = null;
  const d1Endpoint = USE_D1_STAGING_V300 ? D1_GET_ENDPOINTS[action] : null;
  const requestBaseUrl = d1Endpoint
    ? `${D1_API_BASE_URL}/${d1Endpoint}`
    : getGasWebAppUrlV200();

  for (let attempt = 1; attempt <= LIVE_GET_MAX_ATTEMPTS_V19; attempt += 1) {
    if (attempt > 1) await delay(getLiveGetRetryDelayV19());
    searchParams.set("_ts", String(Date.now()));
    const controller = new AbortController();
    let timedOut = false;
    const startedAt = Date.now();
    let response = null;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, LIVE_GET_TIMEOUT_MS_V19);

    try {
      response = await fetch(`${requestBaseUrl}?${searchParams.toString()}`, {
        cache: "no-store",
        signal: controller.signal
      });
      return await parseApiResponse(response, action);
    } catch (error) {
      lastError = classifyLiveGetErrorV19(error, response, timedOut);
      const willRetry = lastError.retryable === true && attempt < LIVE_GET_MAX_ATTEMPTS_V19;
      console.warn("Live API GET attempt failed.", {
        action,
        attempt,
        elapsed_ms: Math.max(0, Date.now() - startedAt),
        status: lastError.status || 0,
        final_hostname: lastError.finalHostname || "",
        category: lastError.category || "unknown",
        will_retry: willRetry
      });
      if (!willRetry) throw lastError;
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  throw lastError || new Error(LIVE_API_UNSTABLE_MESSAGE);
}

function createLiveApiErrorV19(message, metadata) {
  const error = new Error(message || LIVE_API_UNSTABLE_MESSAGE);
  const details = metadata || {};
  error.category = details.category || "unknown";
  error.status = Number(details.status) || 0;
  error.finalHostname = String(details.finalHostname || "");
  error.retryable = details.retryable === true;
  return error;
}

function getResponseHostnameV19(response) {
  try {
    return response && response.url ? new URL(response.url).hostname.toLowerCase() : "";
  } catch (error) {
    return "";
  }
}

function isTransientHttpStatusV19(status) {
  const code = Number(status) || 0;
  return code === 408 || code === 429 || code >= 500;
}

function isGoogleRedirectHostnameV19(hostname) {
  return String(hostname || "").toLowerCase() === "script.googleusercontent.com";
}

function classifyLiveGetErrorV19(error, response, timedOut) {
  if (error && typeof error.retryable === "boolean") return error;
  const status = Number(response && response.status) || 0;
  const finalHostname = getResponseHostnameV19(response);
  if (timedOut) {
    return createLiveApiErrorV19(LIVE_API_UNSTABLE_MESSAGE, {
      category: "timeout", status, finalHostname, retryable: true
    });
  }
  if (error && error.name === "AbortError") {
    return createLiveApiErrorV19(LIVE_API_UNSTABLE_MESSAGE, {
      category: "abort", status, finalHostname, retryable: true
    });
  }
  if (isTransientHttpStatusV19(status)) {
    return createLiveApiErrorV19(LIVE_API_UNSTABLE_MESSAGE, {
      category: `http_${status}`, status, finalHostname, retryable: true
    });
  }
  return createLiveApiErrorV19(LIVE_API_UNSTABLE_MESSAGE, {
    category: "network", status, finalHostname, retryable: status === 0
  });
}

async function loadLiveMasters() {
  if (!getGasWebAppUrlV200()) {
    if (ALLOW_MOCK_MODE) {
      setMockMode("");
    } else {
      setLiveUnavailableMode("GAS Web App URL belum diset.");
    }
    return;
  }

  try {
    const [liveStudents, liveWardens, liveGuards] = await Promise.all([
      apiGet("getStudentLoginDirectory"),
      apiGet("getWardens"),
      apiGet("getGuards")
    ]);

    applyStudentLoginDirectoryV240(normalizeStudentLoginDirectoryV240(liveStudents));
    wardens = liveWardens.map((warden) => warden.nama_warden || warden.name).filter(Boolean);
    guards = liveGuards.map((guard) => guard.nama_guard || guard.name).filter(Boolean);
    isLiveMode = true;
    dataModeMessage = "";
    populateStudents();
    populateStaff();
    await loadTodayRecords();
    updateDataModeIndicator();
    hideLiveRetryButton();
  } catch (error) {
    if (ALLOW_MOCK_MODE) {
      setMockMode(`Live API unavailable. Using mock data. ${error.message}`);
    } else {
      setLiveUnavailableMode(error.message);
    }
  }
}

async function loadTodayRecords() {
  if (!isLiveMode) {
    render();
    return;
  }

  try {
    const isAuthenticated = Boolean(currentSession);
    const accessPayload = isAuthenticated ? buildTodayRecordsAccessPayload() : null;
    const recordsPromise = isAuthenticated
      ? apiPost("getTodayRecords", accessPayload)
      : apiGet("getTodayRecords");
    const needsStaffRoster = currentSession && currentSession.role === "warden";
    const rosterPromise = needsStaffRoster
      ? apiPost("getCurrentHostelRoster", buildCurrentHostelRosterAccessPayloadV240())
      : Promise.resolve(null);
    const [records, roster] = await Promise.all([Promise.resolve(recordsPromise), rosterPromise]);
    if (needsStaffRoster) staffCurrentHostelRosterV240 = roster;
    outingRecords = records.map(isAuthenticated ? mapLiveRecord : mapPublicMonitoringRecord);
    if (currentSession && currentSession.role === "student") {
      studentLastUpdatedAt = new Date();
      updateStudentLastUpdated();
    }
    render();
    if (isAuthenticated && typeof loadProfilePhotoThumbnailsForStudents === "function") {
      loadProfilePhotoThumbnailsForStudents(outingRecords.filter((record) => record.has_profile_photo).map((record) => record.student_id || record.studentId));
    }
    if (els.publicMonitoringPanel && !els.publicMonitoringPanel.hidden) {
      renderMonitoring();
    }
  } catch (error) {
    if (currentSession) {
      outingRecords = [];
    }
    showModeNotice(`Live records unavailable: ${error.message}`);
    render();
  }
}

function normalizeReadOnlyPostValuePerf01(value) {
  if (Array.isArray(value)) {
    return value.map(normalizeReadOnlyPostValuePerf01);
  }
  if (value && typeof value === "object") {
    return Object.keys(value).sort().reduce((normalized, key) => {
      normalized[key] = normalizeReadOnlyPostValuePerf01(value[key]);
      return normalized;
    }, {});
  }
  return value === undefined ? null : value;
}

function getReadOnlyPostInFlightKeyPerf01(action, payload) {
  return JSON.stringify([action, normalizeReadOnlyPostValuePerf01(payload || {})]);
}

async function apiPost(action, payload) {
  if (ALLOW_MOCK_MODE && MOCK_ADMIN_ACTIONS_V200.has(action)) {
    return mockAdminApiPostV200(action, payload);
  }
  const requestKey = READ_ONLY_POST_ACTIONS_PERF01.has(action)
    ? getReadOnlyPostInFlightKeyPerf01(action, payload)
    : "";
  if (requestKey) {
    const pendingEntry = inFlightApiPostsPerf01.get(requestKey);
    if (pendingEntry) return pendingEntry.request;
  }

  const requestPayload = { action, ...payload };
  const d1Endpoint =
    USE_D1_STAGING_V300
      ? D1_POST_ENDPOINTS[action]
      : null;
  const postUrl = d1Endpoint
    ? `${D1_API_BASE_URL}/${d1Endpoint}`
    : getGasWebAppUrlV200();

  const request = fetch(postUrl, {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(requestPayload)
  }).then((response) => parseApiResponse(response, action)).catch((error) => {
    const isWorkerRequest = String(postUrl).includes(".workers.dev/");
    if (isWorkerRequest && error.category !== "application" && error.category !== "proxy_transport") {
      // A connection loss after sending cannot prove that GAS did not commit.
      const uncertain = new Error("Status tindakan belum dapat dipastikan. Semak rekod terkini sebelum menghantar semula.");
      uncertain.category = "proxy_transport";
      uncertain.outcomeUnknown = true;
      uncertain.retryable = false;
      throw uncertain;
    }
    throw error;
  });

  if (!requestKey) return request;
  inFlightApiPostsPerf01.set(requestKey, {
    request,
    wardenMutationGeneration: wardenMutationGenerationPerf01
  });
  const clearRequest = () => {
    const pendingEntry = inFlightApiPostsPerf01.get(requestKey);
    if (pendingEntry && pendingEntry.request === request) {
      inFlightApiPostsPerf01.delete(requestKey);
    }
  };
  request.then(clearRequest, clearRequest);
  return request;
}

async function parseApiResponse(response, action) {
  const text = await response.text();
  const trimmed = text.trim();
  const status = Number(response.status) || 0;
  const finalHostname = getResponseHostnameV19(response);

  if (trimmed.startsWith("<")) {
    const redirectFailure = isGoogleRedirectHostnameV19(finalHostname);
    throw createLiveApiErrorV19(LIVE_API_UNSTABLE_MESSAGE, {
      category: redirectFailure ? "google_redirect_html" : "html_response",
      status,
      finalHostname,
      retryable: redirectFailure || isTransientHttpStatusV19(status)
    });
  }

  let result = null;
  try {
    result = JSON.parse(text);
  } catch (error) {
    throw createLiveApiErrorV19(LIVE_API_UNSTABLE_MESSAGE, {
      category: "invalid_json",
      status,
      finalHostname,
      retryable: isTransientHttpStatusV19(status)
    });
  }

  const proxyCodes = ["UPSTREAM_TIMEOUT", "UPSTREAM_DELIVERY_FAILED", "UPSTREAM_INVALID_RESPONSE",
    "METHOD_NOT_ALLOWED", "ORIGIN_NOT_ALLOWED", "ACTION_NOT_ALLOWED", "REQUEST_TOO_LARGE",
    "RATE_LIMITED", "PATH_NOT_ALLOWED", "HEADERS_NOT_ALLOWED", "INVALID_REQUEST"];
  if (!response.ok && result && result.ok === false && proxyCodes.includes(result.code)) {
    const outcomeUnknown = result.outcome_unknown === true;
    const proxyError = createLiveApiErrorV19(outcomeUnknown
      ? "Status tindakan belum dapat dipastikan. Semak rekod terkini sebelum menghantar semula."
      : result.code === "RATE_LIMITED"
        ? "Terlalu banyak permintaan. Tunggu sebentar sebelum cuba semula."
        : LIVE_API_UNSTABLE_MESSAGE, {
      category: "proxy_transport", status, finalHostname,
      retryable: !outcomeUnknown && [502, 503, 504].includes(status) && result.code.startsWith("UPSTREAM_")
    });
    proxyError.code = result.code;
    proxyError.outcomeUnknown = outcomeUnknown;
    throw proxyError;
  }

  if (!result || result.ok !== true) {
    throw createLiveApiErrorV19(cleanApiError(result && result.error), {
      category: "application",
      status,
      finalHostname,
      retryable: false
    });
  }

  if (!response.ok) {
    const redirected404 = status === 404 && isGoogleRedirectHostnameV19(finalHostname);
    throw createLiveApiErrorV19(cleanApiError(result.error), {
      category: redirected404 ? "google_redirect_404" : `http_${status || "error"}`,
      status,
      finalHostname,
      retryable: redirected404 || isTransientHttpStatusV19(status)
    });
  }

  return result.data;
}

function cleanApiError(message) {
  const text = String(message || "").trim();
  if (!text || text.startsWith("<") || text.includes("Unexpected token")) {
    return LIVE_API_UNSTABLE_MESSAGE;
  }
  return text;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function mapLiveStudent(student) {
  return {
    id: student.student_id || student.id || "",
    student_id: student.student_id || student.id || "",
    studentId: student.student_id || student.id || "",
    no_matrik: student.no_matrik || "",
    noMatrik: student.no_matrik || "",
    name: student.nama || student.name || "",
    nama: student.nama || student.name || "",
    email: student.email || student.student_email || "",
    phone: student.no_tel || "",
    className: student.kelas || student.className || "",
    kelas: student.kelas || student.className || "",
    institution_code: student.institution_code || "",
    gender: student.jantina || student.gender || "",
    jantina: student.jantina || student.gender || "",
    status: student.status || "",
    has_profile_photo: Boolean(student.has_profile_photo),
    photo_updated_at: student.photo_updated_at || ""
  };
}

function mapLiveStaffSessionUser(role, staff, enteredName, enteredPin) {
  const response = staff || {};
  const name = role === "warden"
    ? response.nama_warden || enteredName || ""
    : response.nama_guard || enteredName || "";
  const user = {
    name,
    pin: String(enteredPin || "").trim(),
    email: response.email || "",
    phone: response.no_tel || ""
  };

  if (role === "warden") {
    user.nama_warden = name;
    user.staffRole = normalizeWardenStaffRole(response.staffRole);
    return user;
  }
  if (role === "guard") {
    user.nama_guard = name;
    return user;
  }
  throw new Error("Role staff tidak sah.");
}

function mapLiveRecord(record) {
  return {
    id: record.request_id || "",
    request_id: record.request_id || "",
    studentId: record.student_id || "",
    student_id: record.student_id || "",
    no_matrik: record.no_matrik || "",
    noMatrik: record.no_matrik || "",
    studentName: record.nama || "",
    has_profile_photo: Boolean(record.has_profile_photo),
    photo_updated_at: record.photo_updated_at || "",
    nama: record.nama || "",
    name: record.nama || "",
    className: record.kelas || "",
    kelas: record.kelas || "",
    gender: record.jantina || "",
    jenis_permohonan: record.jenis_permohonan || REQUEST_TYPE.normal,
    purpose: record.tujuan || "",
    tujuan: record.tujuan || "",
    location: record.lokasi || "",
    lokasi: record.lokasi || "",
    jenis_kenderaan: record.jenis_kenderaan || "",
    butiran_kenderaan: record.butiran_kenderaan || "",
    sebab_kecemasan: record.sebab_kecemasan || "",
    catatan_kecemasan: record.catatan_kecemasan || "",
    guardian_contact_available: record.guardian_contact_available === true ||
      String(record.guardian_contact_available || "").trim().toLowerCase() === "true",
    rawStatus: record.status || "",
    status: mapLiveStatus(record.status),
    lewat: record.lewat === "Ya",
    lewatText: record.lewat || "",
    requestedAt: parseDateValue(record.masa_mohon),
    masa_mohon: record.masa_mohon || "",
    approvedAt: parseDateValue(record.masa_approve),
    masa_approve: record.masa_approve || "",
    rejectedAt: record.status === "DITOLAK_WARDEN" ? parseDateValue(record.masa_approve) : null,
    outAt: parseDateValue(record.masa_keluar),
    masa_keluar: record.masa_keluar || "",
    returnedAt: parseDateValue(record.masa_masuk),
    masa_masuk: record.masa_masuk || "",
    approvedBy: record.status === "DILULUSKAN_WARDEN" || record.status === "KELUAR" || record.status === "SELESAI"
      ? record.warden_approve_by || ""
      : "",
    warden_approve_by: record.warden_approve_by || "",
    warden_approve_role: normalizeWardenStaffRole(record.warden_approve_role),
    rejectedBy: record.status === "DITOLAK_WARDEN" ? record.warden_approve_by || "" : "",
    guardOutBy: record.guard_keluar_by || "",
    guard_keluar_by: record.guard_keluar_by || "",
    guardInBy: record.guard_masuk_by || "",
    guard_masuk_by: record.guard_masuk_by || "",
    catatan: record.catatan || "",
    sebab_batal_pelajar: record.sebab_batal_pelajar || "",
    masa_batal_pelajar: record.masa_batal_pelajar || "",
    dibatalkan_oleh: record.dibatalkan_oleh || "",
    selfie_status: record.selfie_status || "",
    selfie_file_id: record.selfie_file_id || "",
    selfie_url: record.selfie_url || "",
    masa_selfie: record.masa_selfie || "",
    selfie_telegram_message_id: record.selfie_telegram_message_id || "",
    earliest_departure_time: record.earliest_departure_time || "",
    operational_urgency: record.operational_urgency && typeof record.operational_urgency === "object"
      ? { ...record.operational_urgency }
      : null,
    departure_confirmation_pending: record.departure_confirmation_pending === true,
    departure_confirmation_requested_at: record.departure_confirmation_requested_at || "",
    no_guard_departure_enabled: record.no_guard_departure_enabled === true
  };
}

function mapPublicMonitoringRecord(record) {
  const lateText = String(record.lewat || "");
  return {
    nama: record.nama || "",
    className: record.kelas || "",
    kelas: record.kelas || "",
    jenis_permohonan: record.jenis_permohonan || REQUEST_TYPE.normal,
    rawStatus: record.status || "",
    status: mapLiveStatus(record.status),
    warden_approve_role: normalizeWardenStaffRole(record.warden_approve_role),
    lewat: lateText.trim().toLowerCase() === "ya",
    lewatText: lateText,
    belum_masuk: record.belum_masuk === true
  };
}

function mapLiveStatus(status) {
  const normalizedStatus = String(status || "").trim();
  const statusMap = {
    MENUNGGU_KELULUSAN: STATUS.pending,
    DILULUSKAN_WARDEN: STATUS.approved,
    DITOLAK_WARDEN: STATUS.rejected,
    DIBATALKAN_PELAJAR: STATUS.studentCancelled,
    DITUTUP_ADMIN: STATUS.adminClosed,
    KELUAR: STATUS.out,
    SELESAI: STATUS.returned
  };

  return statusMap[normalizedStatus] || normalizedStatus || "Status Tidak Diketahui";
}

function parseDateValue(value) {
  if (!value) {
    return null;
  }

  if (value instanceof Date) {
    return value;
  }

  const date = new Date(String(value).replace(" ", "T"));
  return Number.isNaN(date.getTime()) ? null : date;
}

function setMockMode(message) {
  isLiveMode = false;
  dataModeMessage = message || "";
  updateDataModeIndicator();
  populateStudents();
  populateStaff();
  render();
}

function setLiveUnavailableMode(message) {
  isLiveMode = false;
  dataModeMessage = message || LIVE_API_UNSTABLE_MESSAGE;
  students = [];
  wardens = [];
  guards = [];
  outingRecords = [];
  clearAnnouncementBannerV1();
  populateStudents();
  populateStaff();
  updateDataModeIndicator();
  showLiveRetryButton();
  hideLoginPanels();
  els.appWorkspace.classList.remove("active");
  els.accessScreen.classList.remove("hidden");
  showError(
    "Sistem tidak dapat berhubung dengan Google Sheets buat masa ini. Sila tekan Cuba Lagi.",
    "Sambungan Live Tidak Stabil"
  );
}

function showLiveRetryButton() {
  if (!els.dataModeIndicator) {
    setupDataModeIndicator();
  }

  if (!els.dataModeIndicator) {
    return;
  }

  if (!els.liveRetryButton) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "live-retry-button";
    button.textContent = "Cuba Lagi";
    button.addEventListener("click", retryLiveConnection);
    els.dataModeIndicator.insertAdjacentElement("afterend", button);
    els.liveRetryButton = button;
  }

  els.liveRetryButton.hidden = false;
  els.liveRetryButton.disabled = false;
}

function hideLiveRetryButton() {
  if (els.liveRetryButton) {
    els.liveRetryButton.hidden = true;
    els.liveRetryButton.disabled = false;
  }
}

async function retryLiveConnection() {
  if (els.liveRetryButton) {
    els.liveRetryButton.disabled = true;
  }

  try {
    await loadLiveMasters();
    if (isLiveMode) {
      showSuccess("Sambungan live berjaya dipulihkan.", "Live Mode");
    }
  } finally {
    if (els.liveRetryButton && !isLiveMode) {
      els.liveRetryButton.disabled = false;
    }
  }
}

function updateDataModeIndicator() {
  if (!els.dataModeIndicator) {
    els.dataModeIndicator = document.createElement("p");
    els.dataModeIndicator.className = "data-mode-indicator";
    els.dataModeIndicator.setAttribute("aria-live", "polite");
    els.appShell.insertBefore(els.dataModeIndicator, els.appShell.firstElementChild);
  }

  const isLiveUnavailable = !isLiveMode && !ALLOW_MOCK_MODE && Boolean(dataModeMessage);
  els.dataModeIndicator.dataset.modeState = isLiveMode
    ? "live"
    : (ALLOW_MOCK_MODE ? "mock" : (isLiveUnavailable ? "unstable" : "live"));
  els.dataModeIndicator.textContent = isLiveMode
    ? (USE_D1_STAGING_V300 ? "Staging Mode: Cloudflare D1" : "Live Mode: Google Sheets")
    : ALLOW_MOCK_MODE
      ? `Mock Mode: Demo Data${dataModeMessage ? ` - ${dataModeMessage}` : ""}`
    : isLiveUnavailable
      ? "Live Mode: Google Sheets - Sambungan tidak stabil"
      : "Live Mode: Google Sheets";
}

function showModeNotice(message) {
  dataModeMessage = message;
  updateDataModeIndicator();
}

function ensureToastHost() {
  let host = document.querySelector(".toast-host");

  if (!host) {
    host = document.createElement("div");
    host.className = "toast-host";
    host.setAttribute("aria-live", "polite");
    host.setAttribute("aria-atomic", "true");
    document.body.appendChild(host);
  }

  return host;
}

function dismissToast() {
  const host = document.querySelector(".toast-host");

  if (toastTimerId) {
    window.clearTimeout(toastTimerId);
    toastTimerId = null;
  }

  if (host) {
    host.innerHTML = "";
  }
}

function showToast(message, type = "info", title = "") {
  const host = ensureToastHost();
  const safeType = ["error", "success", "warning", "info"].includes(type) ? type : "info";
  const titleMap = {
    error: "Ralat",
    success: "Berjaya",
    warning: "Perhatian",
    info: "Makluman"
  };
  const iconMap = {
    error: "!",
    success: "OK",
    warning: "!",
    info: "i"
  };

  if (toastTimerId) {
    window.clearTimeout(toastTimerId);
  }

  host.innerHTML = `
    <article class="toast-card ${safeType}" role="status">
      <div class="toast-icon" aria-hidden="true">${escapeHtml(iconMap[safeType])}</div>
      <div class="toast-content">
        <strong>${escapeHtml(title || titleMap[safeType])}</strong>
        <p>${escapeHtml(message)}</p>
      </div>
      <button class="toast-close" type="button" aria-label="Tutup makluman">x</button>
    </article>
  `;

  const closeButton = host.querySelector(".toast-close");
  if (closeButton) {
    closeButton.addEventListener("click", dismissToast);
  }

  toastTimerId = window.setTimeout(dismissToast, 4000);
}

function showError(message, title = "Ralat") {
  showToast(message, "error", title);
}

function showSuccess(message, title = "Berjaya") {
  showToast(message, "success", title);
}

function showWarning(message, title = "Perhatian") {
  showToast(message, "warning", title);
}

function showInfo(message, title = "Makluman") {
  showToast(message, "info", title);
}

function setupAppVersionUi() {
  if (els.appVersionText) {
    els.appVersionText.textContent = `eOuting ITU • v${APP_VERSION}`;
  }
}

function buildTodayRecordsAccessPayload() {
  if (!currentSession) {
    return null;
  }

  const user = currentSession.user || currentSession;
  if (currentSession.role === "student") {
    const payload = {
      role: "student",
      student_id: user.student_id || user.studentId || user.id || "",
      no_matrik: user.no_matrik || user.noMatrik || ""
    };
    if (!payload.student_id || !payload.no_matrik) {
      throw new Error("Credential sesi pelajar tidak lengkap.");
    }
    return payload;
  }
  if (currentSession.role === "warden") {
    const payload = { role: "warden", nama_warden: user.nama_warden || user.name || "", pin: user.pin || "" };
    if (!payload.nama_warden || !payload.pin) {
      throw new Error("Credential sesi warden tidak lengkap.");
    }
    return payload;
  }
  if (currentSession.role === "guard") {
    const payload = { role: "guard", nama_guard: user.nama_guard || user.name || "", pin: user.pin || "" };
    if (!payload.nama_guard || !payload.pin) {
      throw new Error("Credential sesi guard tidak lengkap.");
    }
    return payload;
  }
  throw new Error("Role sesi tidak sah untuk rekod operasi.");
}

async function refreshSystemCaches() {
  try {
    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));
    }

    if ("caches" in window) {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.toLowerCase().includes("eouting"))
          .map((cacheName) => caches.delete(cacheName))
      );
    }
  } catch (error) {
    console.warn("System refresh cache cleanup failed:", error);
  } finally {
    window.location.reload();
  }
}

function setupServiceWorkerUpdates() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./service-worker.js");
      watchServiceWorkerUpdate(registration);
      await registration.update();
    } catch (error) {
      console.warn("Service worker registration failed:", error);
    }
  });

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    document.documentElement.dataset.swControllerChanged = "true";
  });
}

function watchServiceWorkerUpdate(registration) {
  if (!registration) {
    return;
  }

  registration.addEventListener("updatefound", () => {
    const newWorker = registration.installing;
    if (!newWorker) {
      return;
    }

    newWorker.addEventListener("statechange", () => {
      if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
        showUpdatePrompt();
      }
    });
  });
}

function showUpdatePrompt() {
  if (document.querySelector(".update-prompt")) {
    return;
  }

  const host = ensureToastHost();
  if (toastTimerId) {
    window.clearTimeout(toastTimerId);
    toastTimerId = null;
  }

  host.innerHTML = `
    <article class="toast-card info update-prompt" role="status">
      <div class="toast-icon" aria-hidden="true">i</div>
      <div class="toast-content">
        <strong>Versi Baru Tersedia</strong>
        <p>Sistem eOuting telah dikemas kini. Sila muat semula untuk versi terbaru.</p>
        <button class="toast-action" type="button">Muat Semula</button>
      </div>
      <button class="toast-close" type="button" aria-label="Tutup makluman">x</button>
    </article>
  `;

  const reloadButton = host.querySelector(".toast-action");
  const closeButton = host.querySelector(".toast-close");
  if (reloadButton) reloadButton.addEventListener("click", () => window.location.reload());
  if (closeButton) closeButton.addEventListener("click", dismissToast);
}

function setupStudentOutingTypesV200() {
  if (els.studentOutingTypesRetryButton && els.studentOutingTypesRetryButton.dataset.ready !== "1") {
    els.studentOutingTypesRetryButton.dataset.ready = "1";
    els.studentOutingTypesRetryButton.addEventListener("click", loadStudentOutingTypesV200);
  }
  if (els.leaveDateInput && els.leaveDateInput.dataset.sameDaySyncV200 !== "1") {
    els.leaveDateInput.dataset.sameDaySyncV200 = "1";
    els.leaveDateInput.addEventListener("change", syncStudentSameDayReturnV200);
  }
}

async function loadStudentOutingTypesV200() {
  if (!currentSession || currentSession.role !== "student" || studentOutingTypesLoadingV200) {
    return;
  }
  studentOutingTypesLoadingV200 = true;
  setStudentOutingTypesStateV200("Memuatkan jenis outing...", false, false);
  if (els.requestTypeSelect) els.requestTypeSelect.disabled = true;
  try {
    const rows = await apiGet("getOutingTypes");
    const activeRows = normalizeStudentOutingTypesV200(rows);
    if (!activeRows.length) {
      useLegacyStudentOutingTypesV200("Tiada konfigurasi aktif. Lima jenis legacy digunakan.", false);
    } else {
      studentOutingTypesV200 = activeRows;
      setOperationalOutingTypesV220(activeRows);
      studentOutingTypesUsingFallbackV200 = false;
      renderStudentOutingTypesV200();
      setStudentOutingTypesStateV200("", false, false);
    }
  } catch (error) {
    useLegacyStudentOutingTypesV200("Konfigurasi gagal dimuatkan. Lima jenis legacy digunakan.", true);
  } finally {
    studentOutingTypesLoadingV200 = false;
    if (els.requestTypeSelect) els.requestTypeSelect.disabled = false;
    updateRequestTypeFields();
    updateStudentSubmitState();
  }
}

function normalizeStudentOutingTypesV200(rows) {
  if (!Array.isArray(rows)) return [];
  const seen = new Set();
  return rows
    .filter((row) => row && row.active !== false)
    .map((row) => ({
      ...row,
      type_code: String(row.type_code || "").trim().toUpperCase(),
      display_name: String(row.display_name || "").trim(),
      sort_order: Number(row.sort_order) || 0,
	active: row.active === undefined ? true : Number(row.active) === 1,
	same_day_only: Number(row.same_day_only) === 1,
	require_leave_date: Number(row.require_leave_date) === 1,
	require_return_date: Number(row.require_return_date) === 1,
	require_return_time: Number(row.require_return_time) === 1,
	require_departure_time: Number(row.require_departure_time) === 1,
	require_guardian_phone: Number(row.require_guardian_phone) === 1,
	require_guardian_relation: Number(row.require_guardian_relation) === 1,
	require_emergency_reason: Number(row.require_emergency_reason) === 1,
	require_purpose: Number(row.require_purpose) === 1,
	require_location: Number(row.require_location) === 1,
	require_vehicle: Number(row.require_vehicle) === 1,
	require_warden_approval: Number(row.require_warden_approval) === 1,
	require_selfie: Number(row.require_selfie) === 1,
      application_open_date: normalizeStudentConfigDateV240(row.application_open_date),
      application_close_date: normalizeStudentConfigDateV240(row.application_close_date),
      application_open_time: normalizeTimeOnlyValue(row.application_open_time),
      application_close_time: normalizeTimeOnlyValue(row.application_close_time),
      earliest_departure_time: normalizeTimeOnlyValue(row.earliest_departure_time),
      fixed_return_time: normalizeTimeOnlyValue(row.fixed_return_time)
    }))
    .filter((row) => {
      if (!row.type_code || !row.display_name || seen.has(row.type_code)) return false;
      seen.add(row.type_code);
      return true;
    })
    .sort((left, right) => (
      left.sort_order - right.sort_order
      || left.display_name.localeCompare(right.display_name)
    ));
}

function normalizeStudentConfigDateV240(value) {
  const text = String(value || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return "";
  const parsed = parseFlexibleDate(text);
  if (!parsed) return "";
  const parts = getKualaLumpurParts(parsed);
  return `${parts.year}-${parts.month}-${parts.day}` === text ? text : "";
}

function getMalaysiaDateKeyV240(value = new Date()) {
  const parts = getKualaLumpurParts(value);
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function updateStudentApplicationDateWindowNoticeV240(config, now = new Date()) {
  if (!els.ruleNotice || !config) return;
  const todayKey = getMalaysiaDateKeyV240(now);
  if (config.application_open_date && todayKey < config.application_open_date) {
    els.ruleNotice.classList.remove("ok");
    els.ruleNotice.textContent = `Permohonan dibuka mulai ${formatDisplayDate(config.application_open_date)}.`;
    return;
  }
  if (config.application_close_date && todayKey > config.application_close_date) {
    els.ruleNotice.classList.remove("ok");
    els.ruleNotice.textContent = `Tempoh permohonan telah ditutup pada ${formatDisplayDate(config.application_close_date)}.`;
  }
}

function useLegacyStudentOutingTypesV200(message, showRetry) {
  studentOutingTypesV200 = buildLegacyStudentOutingTypesV200();
  operationalOutingTypesV220 = buildLegacyStudentOutingTypesV200();
  studentOutingTypesUsingFallbackV200 = true;
  renderStudentOutingTypesV200();
  setStudentOutingTypesStateV200(message, true, showRetry);
}

function renderStudentOutingTypesV200() {
  if (!els.requestTypeSelect) return;
  const previousValue = els.requestTypeSelect.value;
  const rows = normalizeStudentOutingTypesV200(studentOutingTypesV200);
  const safeRows = rows.length ? rows : normalizeStudentOutingTypesV200(buildLegacyStudentOutingTypesV200());
  els.requestTypeSelect.innerHTML = safeRows
    .map((type) => `<option value="${escapeHtml(type.type_code)}">${escapeHtml(type.display_name)}</option>`)
    .join("");
  if (safeRows.some((type) => type.type_code === previousValue)) {
    els.requestTypeSelect.value = previousValue;
  }
  studentOutingTypesV200 = safeRows;
}

function setStudentOutingTypesStateV200(message, isError, showRetry) {
  if (els.studentOutingTypesMessage) {
    els.studentOutingTypesMessage.textContent = message || "";
    els.studentOutingTypesMessage.classList.toggle("error", Boolean(isError));
  }
  if (els.studentOutingTypesRetryButton) {
    els.studentOutingTypesRetryButton.hidden = !showRetry;
  }
}

function getSelectedStudentOutingTypeConfigV200() {
  const typeCode = els.requestTypeSelect ? els.requestTypeSelect.value : "";
  return studentOutingTypesV200.find((type) => type.type_code === typeCode) || null;
}

function setConfigFieldStateV200(field, visible, required, options = {}) {
  if (!field) return;
  const shouldReset = !visible || (options.reset === true && options.clearOnTypeChange === true);
  if (shouldReset) field.value = "";
  setFieldAndLabelHiddenV160(field, !visible);
  field.disabled = !visible;
  field.required = Boolean(visible && required);
  field.readOnly = Boolean(visible && options.readOnly);
  if (visible && options.value !== undefined && options.value !== null && options.value !== "") {
    field.value = String(options.value);
  }
}

function getStudentDateSectionLabelsV240(typeCode) {
  const normalizedTypeCode = String(typeCode || "").trim().toUpperCase();
  if (normalizedTypeCode === REQUEST_TYPE.overnight) {
    return { section: "Maklumat Pulang Bermalam", leaveDate: "Tarikh Keluar" };
  }
  if (normalizedTypeCode === REQUEST_TYPE.semester) {
    return { section: "Maklumat Cuti Semester", leaveDate: "Tarikh Mula Cuti" };
  }
  if (normalizedTypeCode === REQUEST_TYPE.emergency) {
    return { section: "Maklumat Tarikh Keluar", leaveDate: "Tarikh Keluar" };
  }
  return { section: "Maklumat Permohonan", leaveDate: "Tarikh Keluar" };
}

function applyStudentDateSectionLabelsV240(typeCode) {
  if (!els.overnightFields) return;
  const labels = getStudentDateSectionLabelsV240(typeCode);
  const sectionTitle = els.overnightFields.querySelector("h3");
  const leaveDateLabel = els.overnightFields.querySelector('label[for="leaveDateInput"]');
  if (sectionTitle) sectionTitle.textContent = labels.section;
  if (leaveDateLabel) leaveDateLabel.textContent = labels.leaveDate;
}

// 14 Dis 2026: pin lokasi peta (Google Maps) hanya untuk jenis LI tidak tinggal asrama ITU.
const LOCATION_PIN_TYPE_CODES_V248 = ["LI_KELUAR_ASRAMA"];

function isLocationPinTypeV248(typeCode) {
  return LOCATION_PIN_TYPE_CODES_V248.includes(String(typeCode || "").trim().toUpperCase());
}

function getStudentLocationPinV248() {
  return typeof window !== "undefined" && window.ituLocationPin ? window.ituLocationPin.getValue() : null;
}

function applyStudentOutingTypeConfigV200(config) {
  if (!config) return;
  const typeChanged = studentPreviousOutingTypeCodeV200 !== config.type_code;
  const sameDayOnly = config.same_day_only === true;
  const fixedReturnTime = String(config.fixed_return_time || "").trim();
  const hasDepartureDayRule = String(config.departure_allowed_days || "").trim() !== "";
  applyStudentDateSectionLabelsV240(config.type_code);
  const leaveDateRequired = config.require_leave_date === true || hasDepartureDayRule;
  setConfigFieldStateV200(els.leaveDateInput, leaveDateRequired, leaveDateRequired, { reset: typeChanged, clearOnTypeChange: true });
  setConfigFieldStateV200(
    els.returnDateInput,
    config.require_return_date === true && !sameDayOnly,
    config.require_return_date === true && !sameDayOnly,
    { reset: typeChanged, clearOnTypeChange: true }
  );
  setConfigFieldStateV200(
    els.expectedReturnTimeInput,
    config.require_return_time === true,
    config.require_return_time === true,
    { reset: typeChanged, clearOnTypeChange: true, readOnly: Boolean(fixedReturnTime), value: fixedReturnTime }
  );
  setConfigFieldStateV200(
    els.plannedDepartureTimeInput,
    config.require_departure_time === true,
    config.require_departure_time === true,
    { reset: typeChanged, clearOnTypeChange: true }
  );
  setConfigFieldStateV200(els.guardianPhoneInput, config.require_guardian_phone === true, config.require_guardian_phone === true, { reset: typeChanged, clearOnTypeChange: true });
  setConfigFieldStateV200(els.guardianRelationSelect, config.require_guardian_relation === true, config.require_guardian_relation === true, { reset: typeChanged, clearOnTypeChange: true });
  setConfigFieldStateV200(els.emergencyReasonInput, config.require_emergency_reason === true, config.require_emergency_reason === true, { reset: typeChanged, clearOnTypeChange: true });
  setConfigFieldStateV200(els.purposeInput, config.require_purpose === true, config.require_purpose === true, { reset: typeChanged });
  setConfigFieldStateV200(els.locationInput, config.require_location === true, config.require_location === true, { reset: typeChanged });
  setConfigFieldStateV200(els.vehicleTypeSelect, config.require_vehicle === true, config.require_vehicle === true, { reset: typeChanged });
  setConfigFieldStateV200(els.vehicleDetailInput, config.require_vehicle === true, false, { reset: typeChanged });
  if (typeof applySpecialRequestFieldsV251 === "function") applySpecialRequestFieldsV251(config);

  if (typeof window !== "undefined" && window.ituLocationPin) {
    window.ituLocationPin.setVisible(isLocationPinTypeV248(config.type_code));
  }
  const overnightVisible = [els.leaveDateInput, els.returnDateInput, els.expectedReturnTimeInput, els.plannedDepartureTimeInput]
    .some((field) => field && !field.disabled);
  const guardianVisible = [els.guardianPhoneInput, els.guardianRelationSelect, els.emergencyReasonInput]
    .some((field) => field && !field.disabled);
  setSectionVisibleV164(els.overnightFields, overnightVisible);
  setSectionVisibleV164(els.emergencyFields, guardianVisible || (els.emergencyNoteInput && !els.emergencyNoteInput.hidden));
  if (sameDayOnly) syncStudentSameDayReturnV200();
  studentPreviousOutingTypeCodeV200 = config.type_code;
}

// 23 Dis 2026: Permintaan Khas. Dibuka hanya bila GAS menyokongnya supaya teks tidak hilang senyap.
function applySpecialRequestFieldsV251(config) {
  if (!els.specialRequestFields) return;
  const enabled = Boolean(config && config.special_request_enabled === true);
  els.specialRequestFields.hidden = !enabled;
  if (els.vehicleEntryInput) {
    const vehicleAllowed = enabled && config.require_vehicle === true;
    els.vehicleEntryInput.disabled = !vehicleAllowed;
    if (!vehicleAllowed) els.vehicleEntryInput.checked = false;
    const row = els.vehicleEntryInput.closest("label");
    if (row) row.hidden = !vehicleAllowed;
  }
  if (els.specialRequestInput) {
    els.specialRequestInput.disabled = !enabled;
    if (!enabled) els.specialRequestInput.value = "";
  }
  if (typeof syncRideHailingFormV254 === "function") syncRideHailingFormV254();
}

// 23 Dis 2026: Grab/e-hailing tunggu di luar gate utama. Plat diisi selepas diluluskan, termasuk selepas keluar.
function isRideHailingV254(vehicleType) {
  return String(vehicleType || "").trim().toLowerCase() === "grab / e-hailing";
}

function isVehiclePlateV254(value) {
  return /[a-z]/i.test(String(value || "")) && /\d/.test(String(value || ""));
}

function syncRideHailingFormV254() {
  const select = els.vehicleTypeSelect;
  if (!select) return;
  const ride = isRideHailingV254(select.value);
  if (els.vehicleEntryInput) {
    if (ride) els.vehicleEntryInput.checked = false;
    const row = els.vehicleEntryInput.closest("label");
    if (row) row.hidden = ride || els.vehicleEntryInput.disabled;
  }
  if (els.vehicleDetailInput) {
    els.vehicleDetailInput.placeholder = ride
      ? "Grab tunggu di luar gate utama ITU. Kosongkan jika belum tahu no. plat; isi kemudian."
      : "Contoh: JXG 1393, Proton S70 biru";
  }
  if (select.dataset && select.dataset.rideReady !== "1") {
    select.dataset.rideReady = "1";
    select.addEventListener("change", syncRideHailingFormV254);
  }
}

function vehiclePlateTextV254(record) {
  const detail = String(record.butiran_kenderaan || "").trim();
  if (isRideHailingV254(record.jenis_kenderaan) && !isVehiclePlateV254(detail)) return "GRAB – plat belum diisi";
  return detail || "Tiada no. plat";
}

function canFillRidePlateV254(record) {
  return Boolean(record) && (record.status === STATUS.approved || record.status === STATUS.out)
    && isRideHailingV254(record.jenis_kenderaan);
}

function ridePlateActionHtmlV254(record) {
  if (!canFillRidePlateV254(record)) return "";
  const filled = isVehiclePlateV254(record.butiran_kenderaan);
  return `
      <div class="ride-plate${filled ? "" : " ride-plate-missing"}">
        <p>${filled
          ? `🚕 No. plat Grab: <strong>${escapeHtml(record.butiran_kenderaan)}</strong>. Tukar jika pemandu atau kereta bertukar.`
          : "🚕 <strong>No. plat Grab belum diisi.</strong> Isi sebaik pemandu terima tempahan. Masih boleh diisi walaupun anda sudah disahkan keluar. Grab tunggu di luar gate utama ITU."}</p>
        <button class="primary-action" type="button" data-ride-plate="${escapeHtml(getRecordId(record))}">${filled ? "Tukar Plat Grab" : "Isi Plat Grab"}</button>
      </div>`;
}

// Paparan staf: Grab tidak masuk ITU, jadi ini maklumat keselamatan sahaja.
function ridePlateInfoHtmlV255(record) {
  if (!canFillRidePlateV254(record)) return "";
  return `<div class="ride-plate-info${isVehiclePlateV254(record.butiran_kenderaan) ? "" : " ride-plate-info-missing"}"><strong>🚕 ${escapeHtml(vehiclePlateTextV254(record))}</strong><span>Tunggu di luar gate utama ITU</span></div>`;
}

let ridePlateSubmittingV254 = false;

async function submitRidePlateV254(requestId) {
  if (ridePlateSubmittingV254 || !currentSession || currentSession.role !== "student") return;
  const record = findRecordById(requestId);
  if (!canFillRidePlateV254(record)) return;
  const current = isVehiclePlateV254(record.butiran_kenderaan) ? record.butiran_kenderaan : "";
  const input = await promptDialogV247("PLAT GRAB\nSalin no. plat dan model daripada app Grab.\nContoh: VBK 1234, Perodua Bezza putih", current, { okText: "Simpan Plat", icon: "🚕" });
  if (input === null || ridePlateSubmittingV254) return;
  const plate = String(input).replace(/\s+/g, " ").trim();
  if (!isVehiclePlateV254(plate) || plate.length > 80) {
    showError("No. plat tidak sah. Contoh: VBK 1234, Perodua Bezza putih.", "Plat Grab");
    return;
  }
  ridePlateSubmittingV254 = true;
  const loader = typeof window !== "undefined" ? window.ituLoading : null;
  if (loader) loader.show("Menghantar no. plat...", "Sila tunggu sebentar.");
  try {
    if (isLiveMode) {
      const user = currentSession.user || {};
      await apiPost("updateRideHailingPlate", {
        request_id: requestId,
        student_id: user.student_id || user.studentId || user.id || "",
        no_matrik: user.no_matrik || user.noMatrik || "",
        butiran_kenderaan: plate
      });
    }
    updateLocalRecord(requestId, (item) => ({ ...item, butiran_kenderaan: plate }));
    showSuccess("No. plat Grab telah disimpan.", "Plat Grab");
  } catch (error) {
    showError(error.message || "No. plat gagal dihantar. Sila cuba lagi.", "Plat Grab");
  } finally {
    ridePlateSubmittingV254 = false;
    if (loader) loader.hide();
  }
}

function readSpecialRequestV251() {
  const active = Boolean(els.specialRequestFields && !els.specialRequestFields.hidden);
  return {
    permintaan_khas: active && els.specialRequestInput ? els.specialRequestInput.value.trim() : "",
    kenderaan_masuk: active && els.vehicleEntryInput && els.vehicleEntryInput.checked ? "Ya" : ""
  };
}

function validateSpecialRequestV251() {
  const request = readSpecialRequestV251();
  if (request.kenderaan_masuk && !request.permintaan_khas) return "Sila nyatakan tujuan kenderaan perlu masuk kawasan ITU.";
  if (request.kenderaan_masuk && !els.vehicleDetailInput.value.trim()) return "Sila isi No. Plat dalam Butiran Kenderaan.";
  return "";
}

function hasSpecialRequestV251(record) {
  return Boolean(String(record && record.permintaan_khas || "").trim());
}

function specialRequestHtmlV251(record) {
  if (!hasSpecialRequestV251(record)) return "";
  const vehicle = String(record.kenderaan_masuk || "").trim().toLowerCase() === "ya";
  const state = String(record.permintaan_status || "").trim().toUpperCase();
  const subject = vehicle ? "KENDERAAN MASUK ITU" : "PERMINTAAN KHAS";
  const label = {
    DIBENARKAN: `✅ ${subject}: DIBENARKAN`,
    TIDAK_DIBENARKAN: `❌ ${subject}: TIDAK DIBENARKAN`
  }[state] || `⏳ ${subject}: BELUM DIPUTUSKAN`;
  const tone = { DIBENARKAN: "approved", TIDAK_DIBENARKAN: "denied" }[state] || "pending";
  return `
      <div class="special-request special-request-${tone}">
        <strong>${label}</strong>
        ${vehicle ? `<span class="special-request-plate">${escapeHtml(typeof vehiclePlateTextV254 === "function" ? vehiclePlateTextV254(record) : record.butiran_kenderaan || "Tiada no. plat")}</span>` : ""}
        <span>${escapeHtml(record.permintaan_khas)}</span>
        ${record.tarikh && typeof formatDisplayDate === "function" ? `<span>Untuk tarikh: <b>${escapeHtml(formatDisplayDate(record.tarikh))}</b></span>` : ""}
      </div>`;
}

// Tarikh Sheets tiba sebagai ISO UTC (…T16:00Z = tengah malam MYT); guna tarikh Malaysia.
function toMalaysiaDateKeyV251(value) {
  if (!value) return "";
  const text = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const date = parseFlexibleDate(value);
  if (!date) return text;
  const parts = getKualaLumpurParts(date);
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function syncStudentSameDayReturnV200() {
  const config = getSelectedStudentOutingTypeConfigV200();
  if (!config || config.same_day_only !== true || !els.returnDateInput || !els.leaveDateInput) return;
  els.returnDateInput.value = els.leaveDateInput.value;
}

function setupStudentProfilePhotoControls() {
  if (!els.studentProfilePhotoPicker || els.studentProfilePhotoPicker.dataset.ready === "1") return;
  els.studentProfilePhotoPicker.dataset.ready = "1";
  els.studentProfilePhotoPicker.addEventListener("click", openProfilePhotoSourceChooser);
  [els.studentProfilePhotoCameraInput, els.studentProfilePhotoGalleryInput].forEach((input) => {
    if (input) input.addEventListener("change", handleStudentProfilePhotoSelection);
  });
  if (els.profilePhotoCameraButton) {
    els.profilePhotoCameraButton.addEventListener("click", () => chooseStudentProfilePhotoSource(els.studentProfilePhotoCameraInput));
  }
  if (els.profilePhotoGalleryButton) {
    els.profilePhotoGalleryButton.addEventListener("click", () => chooseStudentProfilePhotoSource(els.studentProfilePhotoGalleryInput));
  }
  if (els.profilePhotoSourceCancel) els.profilePhotoSourceCancel.addEventListener("click", closeProfilePhotoSourceChooser);
  if (els.profilePhotoSourceModal) {
    els.profilePhotoSourceModal.addEventListener("click", (event) => {
      if (event.target === els.profilePhotoSourceModal) closeProfilePhotoSourceChooser();
    });
    els.profilePhotoSourceModal.addEventListener("keydown", handleProfilePhotoSourceKeydown);
  }
}

function normalizeWardenStaffRole(value) {
  return String(value || "").trim().toUpperCase() === "HEP" ? "HEP" : "WARDEN";
}

function approvalStaffRole(record) {
  return normalizeWardenStaffRole(record && (record.warden_approve_role || record.staffRole));
}

function approvalStatusLabel(record) {
  return approvalStaffRole(record) === "HEP" ? "Diluluskan HEP" : "Diluluskan Warden";
}

function approvalActorLabel(record) {
  return approvalStaffRole(record) === "HEP" ? "HEP" : "Warden";
}

function openProfilePhotoSourceChooser() {
  if (studentProfileUploadInFlight || !els.profilePhotoSourceModal) return;
  profilePhotoSourceTrigger = document.activeElement;
  els.profilePhotoSourceModal.hidden = false;
  if (els.profilePhotoCameraButton) els.profilePhotoCameraButton.focus();
}

function closeProfilePhotoSourceChooser() {
  if (!els.profilePhotoSourceModal || els.profilePhotoSourceModal.hidden) return;
  els.profilePhotoSourceModal.hidden = true;
  const trigger = profilePhotoSourceTrigger;
  profilePhotoSourceTrigger = null;
  if (trigger && typeof trigger.focus === "function") trigger.focus();
}

function chooseStudentProfilePhotoSource(input) {
  if (!input || studentProfileUploadInFlight) return;
  input.value = "";
  closeProfilePhotoSourceChooser();
  input.click();
}

function handleProfilePhotoSourceKeydown(event) {
  if (event.key === "Escape") {
    event.preventDefault();
    closeProfilePhotoSourceChooser();
    return;
  }
  if (event.key !== "Tab") return;
  const controls = [els.profilePhotoCameraButton, els.profilePhotoGalleryButton, els.profilePhotoSourceCancel]
    .filter((button) => button && !button.disabled);
  if (!controls.length) return;
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function profilePhotoCacheKey(studentId) {
  return String(studentId || "").trim().toLowerCase();
}

function invalidateProfilePhotoCaches(studentId) {
  const key = profilePhotoCacheKey(studentId);
  profilePhotoCacheVersions.set(key, (profilePhotoCacheVersions.get(key) || 0) + 1);
  profilePhotoThumbnails.delete(key);
  profilePhotoFullImages.delete(key);
  profilePhotoThumbnailLoadedKeys.delete(key);
  profilePhotoThumbnailPendingKeys.delete(key);
  profilePhotoFullLoadedKeys.delete(key);
  profilePhotoFullPendingRequests.delete(key);
}

function clearProfilePhotoSessionCaches() {
  profilePhotoSessionGeneration += 1;
  profilePhotoThumbnails.clear();
  profilePhotoFullImages.clear();
  profilePhotoThumbnailLoadedKeys.clear();
  profilePhotoThumbnailPendingKeys.clear();
  profilePhotoFullLoadedKeys.clear();
  profilePhotoFullPendingRequests.clear();
  profilePhotoCacheVersions.clear();
}

function profilePhotoInitials(name) {
  return String(name || "?").trim().split(/\s+/).slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase()).join("") || "?";
}

function safeProfilePhotoDataUri(value) {
  const dataUri = String(value || "");
  return /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(dataUri) ? dataUri : "";
}

function profilePhotoMarkup(studentId, studentName, extraClass = "", studentMeta = "", preferFull = false) {
  const key = profilePhotoCacheKey(studentId);
  const photo = preferFull && profilePhotoFullImages.has(key)
    ? profilePhotoFullImages.get(key)
    : profilePhotoThumbnails.get(key);
  const dataUri = safeProfilePhotoDataUri(photo && photo.photo_data_uri);
  const className = `profile-photo-frame ${extraClass}`.trim();
  if (dataUri) {
    return `<button class="${className} profile-photo-preview-trigger" type="button" data-profile-photo-preview="${escapeHtml(studentId)}" data-profile-photo-name="${escapeHtml(studentName || "Pelajar")}" data-profile-photo-meta="${escapeHtml(studentMeta)}" aria-label="Lihat foto profil ${escapeHtml(studentName || "pelajar")}"><img src="${escapeHtml(dataUri)}" alt=""></button>`;
  }
  return `<span class="${className} profile-photo-placeholder" aria-label="Tiada foto profil">${escapeHtml(profilePhotoInitials(studentName))}</span>`;
}

function setupProfilePhotoPreview() {
  if (!els.profilePhotoModal || els.profilePhotoModal.dataset.ready === "1") return;
  els.profilePhotoModal.dataset.ready = "1";
  document.addEventListener("click", handleProfilePhotoPreviewClick);
  document.addEventListener("keydown", handleProfilePhotoPreviewKeydown);
}

function handleProfilePhotoPreviewClick(event) {
  const retry = event.target.closest("#profilePhotoModalRetry");
  if (retry && els.profilePhotoModal && !els.profilePhotoModal.hidden) {
    const studentId = String(els.profilePhotoModal.dataset.studentId || "");
    if (studentId) openProfilePhotoPreview(profilePhotoPreviewTrigger, { force: true });
    return;
  }
  const trigger = event.target.closest("[data-profile-photo-preview]");
  if (trigger) {
    openProfilePhotoPreview(trigger);
    return;
  }
  if (!els.profilePhotoModal || els.profilePhotoModal.hidden) return;
  if (event.target === els.profilePhotoModal || event.target.closest("#profilePhotoModalClose")) {
    closeProfilePhotoPreview();
  }
}

function handleProfilePhotoPreviewKeydown(event) {
  if (event.key === "Escape" && els.profilePhotoModal && !els.profilePhotoModal.hidden) {
    event.preventDefault();
    closeProfilePhotoPreview();
    return;
  }
  if (event.key === "Tab" && els.profilePhotoModal && !els.profilePhotoModal.hidden) {
    event.preventDefault();
    els.profilePhotoModalClose.focus();
  }
}

async function openProfilePhotoPreview(trigger, options) {
  if (!currentSession || !trigger || !els.profilePhotoModal) return;
  const studentId = String(trigger.dataset.profilePhotoPreview || "").trim();
  const key = profilePhotoCacheKey(studentId);
  const thumbnail = profilePhotoThumbnails.get(key);
  const fullPhoto = profilePhotoFullImages.get(key);
  const thumbnailDataUri = safeProfilePhotoDataUri(thumbnail && thumbnail.photo_data_uri);
  const fullDataUri = safeProfilePhotoDataUri(fullPhoto && fullPhoto.photo_data_uri);
  if (!thumbnailDataUri && !fullDataUri) return;
  const studentName = String(trigger.dataset.profilePhotoName || "Pelajar").trim() || "Pelajar";
  const studentMeta = String(trigger.dataset.profilePhotoMeta || "").trim();
  profilePhotoPreviewTrigger = trigger;
  els.profilePhotoModal.dataset.studentId = key;
  els.profilePhotoModalImage.src = fullDataUri || thumbnailDataUri;
  els.profilePhotoModalImage.alt = `Foto profil ${studentName}`;
  els.profilePhotoModalName.textContent = studentName;
  els.profilePhotoModalMeta.textContent = studentMeta;
  els.profilePhotoModalMeta.hidden = !studentMeta;
  profilePhotoPreviewBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  els.profilePhotoModal.hidden = false;
  els.profilePhotoModalClose.focus();
  setProfilePhotoModalState(fullDataUri ? "" : "Memuatkan foto penuh...", false);
  if (fullDataUri && !(options && options.force === true)) return;
  try {
    const loaded = await loadFullProfilePhotoForStudent(studentId, options);
    if (els.profilePhotoModal.hidden || els.profilePhotoModal.dataset.studentId !== key) return;
    const loadedDataUri = safeProfilePhotoDataUri(loaded && loaded.photo_data_uri);
    if (!loadedDataUri) {
      setProfilePhotoModalState("Foto penuh tidak tersedia.", true);
      return;
    }
    els.profilePhotoModalImage.src = loadedDataUri;
    setProfilePhotoModalState("", false);
  } catch (error) {
    if (!els.profilePhotoModal.hidden && els.profilePhotoModal.dataset.studentId === key) {
      setProfilePhotoModalState("Foto penuh gagal dimuatkan.", true);
    }
  }
}

function setProfilePhotoModalState(message, canRetry) {
  if (els.profilePhotoModalStatus) {
    els.profilePhotoModalStatus.textContent = message || "";
    els.profilePhotoModalStatus.hidden = !message;
  }
  if (els.profilePhotoModalRetry) els.profilePhotoModalRetry.hidden = !canRetry;
}

function closeProfilePhotoPreview() {
  if (!els.profilePhotoModal || els.profilePhotoModal.hidden) return;
  els.profilePhotoModal.hidden = true;
  delete els.profilePhotoModal.dataset.studentId;
  els.profilePhotoModalImage.removeAttribute("src");
  els.profilePhotoModalImage.alt = "";
  setProfilePhotoModalState("", false);
  document.body.style.overflow = profilePhotoPreviewBodyOverflow;
  const trigger = profilePhotoPreviewTrigger;
  profilePhotoPreviewTrigger = null;
  if (trigger && document.contains(trigger)) trigger.focus();
}

function buildProfilePhotoAccessPayload(studentIds) {
  const ids = Array.from(new Set((studentIds || []).map((id) => String(id || "").trim()).filter(Boolean)));
  if (!currentSession) throw new Error("Akses sesi diperlukan.");
  if (currentSession.role === "admin") {
    return Object.assign(buildAdminCredentialPayloadV200(), { role: "admin", student_ids: ids });
  }
  return Object.assign(buildTodayRecordsAccessPayload(), { student_ids: ids });
}

async function loadProfilePhotoThumbnailsForStudents(studentIds, options) {
  const force = Boolean(options && options.force === true);
  const ids = Array.from(new Set((studentIds || []).map((id) => String(id || "").trim()).filter(Boolean)))
    .filter((id) => {
      const key = profilePhotoCacheKey(id);
      return !profilePhotoThumbnailPendingKeys.has(key) && (force || !profilePhotoThumbnailLoadedKeys.has(key));
    });
  if (!ids.length || !currentSession || !isLiveMode) return;
  const requestGeneration = profilePhotoSessionGeneration;
  const requestVersions = new Map(ids.map((id) => {
    const key = profilePhotoCacheKey(id);
    return [key, profilePhotoCacheVersions.get(key) || 0];
  }));
  ids.forEach((id) => profilePhotoThumbnailPendingKeys.add(profilePhotoCacheKey(id)));
  try {
    const response = await apiPost("getStudentProfilePhotos", Object.assign(
      buildProfilePhotoAccessPayload(ids), { photo_variant: "thumbnail" }
    ));
    const photos = response && Array.isArray(response.photos) ? response.photos : [];
    ids.forEach((id) => {
      const key = profilePhotoCacheKey(id);
      if (requestGeneration !== profilePhotoSessionGeneration ||
          requestVersions.get(key) !== (profilePhotoCacheVersions.get(key) || 0)) return;
      profilePhotoThumbnails.delete(key);
      profilePhotoThumbnailLoadedKeys.add(key);
    });
    photos.forEach((photo) => {
      const key = profilePhotoCacheKey(photo.student_id);
      if (!requestVersions.has(key) || requestGeneration !== profilePhotoSessionGeneration ||
          requestVersions.get(key) !== (profilePhotoCacheVersions.get(key) || 0)) return;
      const dataUri = safeProfilePhotoDataUri(photo.photo_data_uri);
      if (photo.student_id && dataUri) {
        profilePhotoThumbnails.set(key, {
          photo_data_uri: dataUri,
          photo_updated_at: photo.photo_updated_at || ""
        });
      }
    });
    profilePhotoBatchWarningAt = 0;
    profilePhotoBatchWarningType = "";
    renderProfilePhotoConsumers();
  } catch (error) {
    warnProfilePhotoBatchFailure(error);
  } finally {
    ids.forEach((id) => {
      const key = profilePhotoCacheKey(id);
      if (requestGeneration === profilePhotoSessionGeneration &&
          requestVersions.get(key) === (profilePhotoCacheVersions.get(key) || 0)) {
        profilePhotoThumbnailPendingKeys.delete(key);
      }
    });
  }
}

async function loadFullProfilePhotoForStudent(studentId, options) {
  const id = String(studentId || "").trim();
  const key = profilePhotoCacheKey(id);
  const force = Boolean(options && options.force === true);
  if (!id || !currentSession) return null;
  if (!force && profilePhotoFullLoadedKeys.has(key)) return profilePhotoFullImages.get(key) || null;
  if (profilePhotoFullPendingRequests.has(key)) return profilePhotoFullPendingRequests.get(key);
  if (!isLiveMode) return profilePhotoFullImages.get(key) || profilePhotoThumbnails.get(key) || null;
  const requestGeneration = profilePhotoSessionGeneration;
  const requestVersion = profilePhotoCacheVersions.get(key) || 0;

  const request = (async () => {
    const response = await apiPost("getStudentProfilePhotos", Object.assign(
      buildProfilePhotoAccessPayload([id]), { photo_variant: "full" }
    ));
    if (requestGeneration !== profilePhotoSessionGeneration ||
        requestVersion !== (profilePhotoCacheVersions.get(key) || 0)) return null;
    const photo = response && Array.isArray(response.photos) ? response.photos[0] : null;
    const dataUri = safeProfilePhotoDataUri(photo && photo.photo_data_uri);
    profilePhotoFullImages.delete(key);
    profilePhotoFullLoadedKeys.add(key);
    if (!photo || !dataUri || profilePhotoCacheKey(photo.student_id) !== key) return null;
    const cached = { photo_data_uri: dataUri, photo_updated_at: photo.photo_updated_at || "" };
    profilePhotoFullImages.set(key, cached);
    return cached;
  })();
  profilePhotoFullPendingRequests.set(key, request);
  try {
    return await request;
  } finally {
    if (profilePhotoFullPendingRequests.get(key) === request) profilePhotoFullPendingRequests.delete(key);
  }
}

function warnProfilePhotoBatchFailure(error) {
  const rawType = String(error && error.name || "Error");
  const safeType = /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(rawType) ? rawType : "Error";
  const now = Date.now();
  if (profilePhotoBatchWarningType === safeType && now - profilePhotoBatchWarningAt < 60000) return;
  profilePhotoBatchWarningType = safeType;
  profilePhotoBatchWarningAt = now;
  console.warn("Profile photo batch request failed", { error_type: safeType });
}

function renderProfilePhotoConsumers() {
  if (!currentSession) return;
  if (currentSession.role === "student") renderStudent();
  if (currentSession.role === "warden") renderWarden();
  if (currentSession.role === "guard") renderGuard();
  if (currentSession.role === "admin" && activeAdminSectionV200 === "students") renderAdminStudentsV200();
  if (currentSession.role === "admin" && activeAdminSectionV200 === "monitoring") renderAdminMonitoringV210({ recordsOnly: true });
}

function renderStudentProfilePhotoArea() {
  if (!els.studentIdentityProfilePhoto || !currentSession || currentSession.role !== "student") return;
  const student = currentSession.user || {};
  const studentId = student.student_id || student.studentId || student.id || "";
  const key = profilePhotoCacheKey(studentId);
  const thumbnail = profilePhotoThumbnails.get(key);
  const fullPhoto = profilePhotoFullImages.get(key);
  const photo = fullPhoto || thumbnail;
  const hasPhoto = Boolean(photo || student.has_profile_photo);
  els.studentIdentityProfilePhoto.innerHTML = profilePhotoMarkup(
    studentId,
    student.name || student.nama || "Pelajar",
    "profile-photo-identity",
    [student.className || student.kelas, student.no_matrik || studentId].filter(Boolean).join(" · "),
    true
  );
  const updatedAt = photo && photo.photo_updated_at || student.photo_updated_at || "";
  els.studentProfilePhotoUpdated.textContent = updatedAt ? `Dikemas kini: ${formatDisplayDateTime(updatedAt)}` : "";
  els.studentProfilePhotoPicker.textContent = hasPhoto ? "Kemaskini Foto" : "Tambah Foto";
  els.studentProfilePhotoPicker.classList.toggle("is-disabled", studentProfileUploadInFlight);
  els.studentProfilePhotoPicker.disabled = studentProfileUploadInFlight;
  [els.studentProfilePhotoCameraInput, els.studentProfilePhotoGalleryInput].forEach((input) => {
    if (input) input.disabled = studentProfileUploadInFlight;
  });
}

async function handleStudentProfilePhotoSelection(event) {
  const input = event.currentTarget;
  const file = input.files && input.files[0];
  if (!file || studentProfileUploadInFlight || !currentSession || currentSession.role !== "student") return;
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (allowedTypes.indexOf(String(file.type || "").toLowerCase()) === -1 || file.size > 2 * 1024 * 1024) {
    input.value = "";
    els.studentProfilePhotoMessage.textContent = "Pilih fail JPEG, PNG atau WebP yang tidak melebihi 2 MB.";
    els.studentProfilePhotoMessage.classList.add("error");
    return;
  }

  studentProfileUploadInFlight = true;
  els.studentProfilePhotoMessage.classList.remove("error");
  els.studentProfilePhotoMessage.textContent = "Memampatkan dan memuat naik foto...";
  renderStudentProfilePhotoArea();
  try {
    const compressed = await compressStudentProfilePhoto(file);
    const studentId = getCurrentStudentId();
    let result;
    if (isLiveMode) {
      result = await apiPost("submitStudentProfilePhoto", {
        student_id: studentId,
        no_matrik: getCurrentStudentNoMatrik(),
        image_base64: compressed.base64,
        mime_type: compressed.mimeType
      });
      currentSession.user.has_profile_photo = true;
      currentSession.user.photo_updated_at = result.photo_updated_at || "";
      invalidateProfilePhotoCaches(studentId);
      profilePhotoFullImages.set(profilePhotoCacheKey(studentId), {
        photo_data_uri: compressed.dataUri,
        photo_updated_at: result.photo_updated_at || ""
      });
      profilePhotoFullLoadedKeys.add(profilePhotoCacheKey(studentId));
      await loadProfilePhotoThumbnailsForStudents([studentId], { force: true });
    } else {
      const updatedAt = new Date().toISOString();
      invalidateProfilePhotoCaches(studentId);
      profilePhotoThumbnails.set(profilePhotoCacheKey(studentId), { photo_data_uri: compressed.dataUri, photo_updated_at: updatedAt });
      profilePhotoFullImages.set(profilePhotoCacheKey(studentId), { photo_data_uri: compressed.dataUri, photo_updated_at: updatedAt });
      profilePhotoThumbnailLoadedKeys.add(profilePhotoCacheKey(studentId));
      profilePhotoFullLoadedKeys.add(profilePhotoCacheKey(studentId));
      currentSession.user.has_profile_photo = true;
      currentSession.user.photo_updated_at = updatedAt;
    }
    els.studentProfilePhotoMessage.textContent = "Foto profil berjaya dikemas kini.";
    showSuccess("Foto profil berjaya dikemas kini.", "Foto Profil");
  } catch (error) {
    els.studentProfilePhotoMessage.textContent = error.message || "Foto profil gagal dimuat naik. Foto semasa dikekalkan.";
    els.studentProfilePhotoMessage.classList.add("error");
  } finally {
    studentProfileUploadInFlight = false;
    input.value = "";
    renderStudentProfilePhotoArea();
  }
}

async function compressStudentProfilePhoto(file) {
  const bitmap = await loadReturnSelfieBitmap(file);
  const targetRatio = 3 / 4;
  const sourceRatio = bitmap.width / bitmap.height;
  let sourceX = 0;
  let sourceY = 0;
  let sourceWidth = bitmap.width;
  let sourceHeight = bitmap.height;
  if (sourceRatio > targetRatio) {
    sourceWidth = Math.round(bitmap.height * targetRatio);
    sourceX = Math.round((bitmap.width - sourceWidth) / 2);
  } else if (sourceRatio < targetRatio) {
    sourceHeight = Math.round(bitmap.width / targetRatio);
    sourceY = Math.round((bitmap.height - sourceHeight) / 2);
  }
  const scale = Math.min(1, 600 / sourceWidth, 800 / sourceHeight);
  const width = Math.max(1, Math.round(sourceWidth * scale));
  const height = Math.max(1, Math.round(sourceHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { alpha: false });
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  context.drawImage(bitmap, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, width, height);
  if (typeof bitmap.close === "function") bitmap.close();
  let blob = await canvasToJpegBlob(canvas, 0.82);
  if (blob.size > 700 * 1024) blob = await canvasToJpegBlob(canvas, 0.72);
  if (!blob.size || blob.size > 800 * 1024) {
    throw new Error("Foto masih terlalu besar selepas dimampatkan. Sila pilih foto lain.");
  }
  const base64 = await blobToBase64(blob);
  return { base64: base64, mimeType: "image/jpeg", dataUri: "data:image/jpeg;base64," + base64 };
}

function startStudentSession(student) {
  try {
    const initialRecordsRequest = startSession("student", student);
    loadStudentOutingTypesV200();
    const studentId = student.student_id || student.studentId || student.id || "";
    loadProfilePhotoThumbnailsForStudents([studentId]);
    return initialRecordsRequest;
  } catch (error) {
    console.warn("Student view render warning:", error);
    if (!els.studentRecordsList || !els.studentRecordsList.innerHTML.trim()) {
      showError("Paparan rekod gagal dimuat. Sila tekan Refresh Status.", "Paparan Rekod");
    }
    return null;
  }
}

// Basic pilot device-session persistence. For production, replace PIN persistence with backend session token or Google login.
function rememberSessionIfRequested(role, user, checkbox) {
  if (!checkbox || !checkbox.checked) {
    clearSavedSession();
    return;
  }

  saveSession(role, user);
}

function saveSession(role, user) {
  const duration = SESSION_DURATION_MS[role];
  if (!duration || !user) {
    return;
  }

  const session = {
    role,
    displayName: user.name || user.nama || user.nama_warden || user.nama_guard || "",
    expiresAt: Date.now() + duration
  };

  if (role === "student") {
    session.student_id = user.student_id || user.studentId || user.id || "";
    session.no_matrik = user.no_matrik || user.noMatrik || "";
    session.nama = user.nama || user.name || "";
    session.email = user.email || "";
    session.kelas = user.kelas || user.className || "";
  }

  if (role === "warden") {
    session.nama_warden = user.nama_warden || user.name || "";
    session.pin = user.pin || "";
    session.staffRole = normalizeWardenStaffRole(user.staffRole);
  }

  if (role === "guard") {
    session.nama_guard = user.nama_guard || user.name || "";
    session.pin = user.pin || "";
  }

  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch (error) {
    console.warn("Unable to save device session.");
  }
}

function getSavedSession() {
  try {
    const rawSession = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!rawSession) {
      return null;
    }

    const session = JSON.parse(rawSession);
    if (!session.expiresAt || Date.now() > Number(session.expiresAt)) {
      clearSavedSession();
      return null;
    }

    return session;
  } catch (error) {
    clearSavedSession();
    return null;
  }
}

function clearSavedSession() {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch (error) {
    console.warn("Unable to clear device session.");
  }
}

async function restoreSavedSession() {
  const session = getSavedSession();
  if (!session) {
    return false;
  }

  const authLoadingToken = showAuthLoadingV220(session.role, true);
  try {

  if (session.role === "student") {
    const student = findStudentForSavedSession(session) || {
      id: session.student_id || "",
      student_id: session.student_id || "",
      studentId: session.student_id || "",
      no_matrik: session.no_matrik || "",
      noMatrik: session.no_matrik || "",
      name: session.nama || session.displayName || "",
      nama: session.nama || session.displayName || "",
      email: session.email || "",
      className: session.kelas || "",
      kelas: session.kelas || ""
    };
    const initialRecordsRequest = startStudentSession(student);
    if (initialRecordsRequest) await initialRecordsRequest;
    return true;
  }

  if (session.role === "warden") {
    await wardenDirectoryLoadPromisePerf01;
    const wardenName = session.nama_warden || session.displayName || "";
    const isKnownWarden = wardens.some((warden) => normalizeValue(warden) === normalizeValue(wardenName));
    if (!session.pin || !isKnownWarden) {
      clearSavedSession();
      showInfo("Sesi warden tamat. Sila log masuk semula.");
      return false;
    }

    startSession("warden", {
      name: wardenName,
      nama_warden: wardenName,
      pin: session.pin,
      staffRole: normalizeWardenStaffRole(session.staffRole)
    });
    return true;
  }

  if (session.role === "guard") {
    await guardDirectoryLoadPromisePerf01;
    const guardName = session.nama_guard || session.displayName || "";
    const isKnownGuard = guards.some((guard) => normalizeValue(guard) === normalizeValue(guardName));
    if (!session.pin || !isKnownGuard) {
      clearSavedSession();
      showInfo("Sesi guard tamat. Sila log masuk semula.");
      return false;
    }

    startSession("guard", {
      name: guardName,
      nama_guard: guardName,
      pin: session.pin
    });
    return true;
  }

  clearSavedSession();
  return false;
  } finally {
    hideAuthLoadingV220(authLoadingToken);
  }
}

function findStudentForSavedSession(session) {
  const student = students.find((item) => (
    (session.student_id && normalizeValue(item.student_id || item.studentId || item.id) === normalizeValue(session.student_id)) ||
    (session.no_matrik && normalizeValue(item.no_matrik || item.noMatrik) === normalizeValue(session.no_matrik)) ||
    (session.nama && normalizeValue(item.nama || item.name) === normalizeValue(session.nama))
  ));

  if (!student) {
    return null;
  }

  return {
    ...student,
    no_matrik: session.no_matrik || student.no_matrik || student.noMatrik || "",
    noMatrik: session.no_matrik || student.no_matrik || student.noMatrik || "",
    email: session.email || student.email || ""
  };
}

function setupFeedbackMessageObservers() {
  observeFeedbackMessage(els.studentMessage, inferStudentMessageToast);
}

function observeFeedbackMessage(element, resolver) {
  if (!element || element.dataset.toastObserved === "true") {
    return;
  }

  element.dataset.toastObserved = "true";
  let lastMessage = "";
  const observer = new MutationObserver(() => {
    const message = element.textContent.trim();

    if (!message || message === lastMessage) {
      return;
    }

    lastMessage = message;
    const toast = resolver(message);
    showToast(message, toast.type, toast.title);
  });

  observer.observe(element, {
    childList: true,
    characterData: true,
    subtree: true
  });
}

function inferStudentMessageToast(message) {
  const lowerMessage = normalizeValue(message);

  if (lowerMessage.includes("telah dihantar")) {
    return { type: "success", title: "Permohonan Dihantar" };
  }

  if (
    lowerMessage.includes("hanya dibuka") ||
    lowerMessage.includes("sila") ||
    lowerMessage.includes("sudah mempunyai")
  ) {
    return { type: "warning", title: "Perhatian" };
  }

  if (lowerMessage.includes("gagal") || lowerMessage.includes("ralat")) {
    return { type: "error", title: "Ralat" };
  }

  return { type: "info", title: "Makluman" };
}

function ensureStudentRefreshControls() {
  if (els.studentRefreshButton) {
    return;
  }

  const controls = document.createElement("div");
  controls.className = "student-refresh-controls";
  controls.style.display = "grid";
  controls.style.gap = "6px";
  controls.style.margin = "10px 0";

  els.studentRefreshButton = document.createElement("button");
  els.studentRefreshButton.className = "secondary-action";
  els.studentRefreshButton.type = "button";
  els.studentRefreshButton.textContent = "Refresh Status";
  els.studentRefreshButton.addEventListener("click", async () => {
    await refreshStudentLiveRecords(true);
  });

  els.studentLastUpdated = document.createElement("small");
  els.studentLastUpdated.style.color = "#5b6678";

  controls.appendChild(els.studentRefreshButton);
  controls.appendChild(els.studentLastUpdated);
  if (els.studentHistoryRefreshControls) {
    els.studentHistoryRefreshControls.appendChild(controls);
  } else {
    els.studentRecordsList.parentNode.insertBefore(controls, els.studentRecordsList);
  }
}

async function refreshStudentLiveRecords(includeAnnualSummary = false) {
  if (!currentSession || currentSession.role !== "student") {
    stopStudentAutoRefresh();
    return;
  }

  if (isLiveMode) {
    const requests = [loadTodayRecords()];
    if (includeAnnualSummary) {
      requests.push(loadStudentAnnualSummary());
    }
    await Promise.all(requests);
  } else {
    if (includeAnnualSummary) {
      studentAnnualSummary = buildMockStudentAnnualSummary();
    }
    renderStudent();
  }

  studentLastUpdatedAt = new Date();
  updateStudentLastUpdated();
}

async function loadStudentAnnualSummary() {
  if (!currentSession || currentSession.role !== "student") {
    return;
  }

  const user = currentSession.user || {};
  const studentId = user.student_id || user.studentId || user.id || "";
  const noMatrik = user.no_matrik || user.noMatrik || "";
  if (!studentId || !noMatrik) {
    throw new Error("Credential sesi pelajar tidak lengkap.");
  }

  if (els.studentAnnualSummary) {
    els.studentAnnualSummary.textContent = "Jumlah Outing: Memuatkan...";
  }

  try {
    const response = await apiPost("getStudentAnnualSummary", {
      student_id: studentId,
      no_matrik: noMatrik
    });
    studentAnnualSummary = normalizeStudentAnnualSummary(response);
  } catch (error) {
    studentAnnualSummary = { year: getMalaysiaYearV200(), total_outings: 0, history_records: [], error: true };
  } finally {
    renderStudentAnnualSummary();
    renderStudentAnnualHistory();
  }
}

function normalizeStudentAnnualSummary(summary) {
  const source = summary || {};
  const historyRecords = Array.isArray(source.history_records) ? source.history_records : [];
  return {
    year: Number(source.year || getMalaysiaYearV200()),
    total_outings: Number(source.total_outings || 0),
    history_records: historyRecords.map((record) => ({
      tarikh: record.tarikh || "",
      jenis_permohonan: record.jenis_permohonan || "",
      rawStatus: String(record.status || "").trim(),
      status: mapLiveStatus(record.status)
    }))
  };
}

function buildMockStudentAnnualSummary() {
  const currentYear = getMalaysiaYearV200();
  const historyRecords = outingRecords.filter((record) => {
    const status = record.rawStatus || reverseDisplayStatus(record.status);
    const date = parseFlexibleDate(record.tarikh || record.masa_mohon || record.requestedAt);
    return isRecordForCurrentStudent(record) && status === "SELESAI" && date && date.getFullYear() === currentYear;
  }).map((record) => ({
    tarikh: record.tarikh || record.masa_mohon || record.requestedAt || "",
    jenis_permohonan: record.jenis_permohonan || "",
    rawStatus: "SELESAI",
    status: mapLiveStatus("SELESAI")
  }));
  return { year: currentYear, total_outings: historyRecords.length, history_records: historyRecords };
}

function renderStudentAnnualSummary() {
  if (!els.studentAnnualSummary) {
    return;
  }
  if (!studentAnnualSummary) {
    const year = getMalaysiaYearV200();
    els.studentAnnualSummary.textContent = `Jumlah Outing ${year}: —`;
    return;
  }
  if (studentAnnualSummary.error) {
    els.studentAnnualSummary.textContent = `Jumlah Outing ${Number(studentAnnualSummary.year)}: Tidak dapat dimuatkan`;
    return;
  }
  const totalOutings = Number(studentAnnualSummary.total_outings || 0);
  els.studentAnnualSummary.innerHTML = `Jumlah Outing ${Number(studentAnnualSummary.year)}: <strong data-rolling-number="${totalOutings}" data-rolling-key="annual">${totalOutings}</strong> kali`;
  animateRollingNumbers(els.studentAnnualSummary, "student-summary");
}

function renderStudentAnnualHistory() {
  if (!els.studentRecordsList) {
    return;
  }
  const historyRecords = studentAnnualSummary && !studentAnnualSummary.error && Array.isArray(studentAnnualSummary.history_records)
    ? studentAnnualSummary.history_records
    : [];
  els.studentRecordsList.innerHTML = renderStudentHistoryRecords(historyRecords);
}

function getMalaysiaYearV200() {
  return Number(new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    timeZone: "Asia/Kuala_Lumpur"
  }).format(new Date()));
}

function startStudentAutoRefresh() {
  stopStudentAutoRefresh();

  if (!isLiveMode || !currentSession || currentSession.role !== "student") {
    return;
  }

  studentRefreshIntervalId = window.setInterval(() => {
    handleStudentAutoRefreshTick();
  }, 30000);
}

function handleStudentAutoRefreshTick() {
  const transitionRefreshStarted = updateStudentUrgencyDisplay(new Date());
  if (!transitionRefreshStarted) {
    refreshStudentLiveRecords();
  }
}

function stopStudentAutoRefresh() {
  if (studentRefreshIntervalId) {
    window.clearInterval(studentRefreshIntervalId);
    studentRefreshIntervalId = null;
  }
  studentUrgencyTransitionRefreshKey = "";
}

function stopMonitoringAutoRefresh() {
  if (monitoringRefreshIntervalId) {
    window.clearInterval(monitoringRefreshIntervalId);
    monitoringRefreshIntervalId = null;
  }
}

function updateMonitoringLastUpdated() {
  if (!els.monitorLastUpdated) {
    return;
  }

  els.monitorLastUpdated.textContent = monitorLastUpdatedAt
    ? `Dikemaskini: ${formatDisplayTime(monitorLastUpdatedAt)}`
    : "";
}

function renderMonitoring() {
  if (!els.monitorSummary || !els.monitorRecordsList) {
    return;
  }

  const summaryItems = [
    ["Menunggu Kelulusan", countByStatus(STATUS.pending)],
    ["Diluluskan", countByStatus(STATUS.approved)],
    ["Sedang Keluar", countByStatus(STATUS.out)],
    ["Selesai", countByStatus(STATUS.returned)],
    ["Lewat", outingRecords.filter((record) => record.lewat).length],
    ["Ditolak", countByStatus(STATUS.rejected)],
    ["Kecemasan", outingRecords.filter((record) => record.jenis_permohonan === REQUEST_TYPE.emergency).length]
  ];

  els.monitorSummary.innerHTML = summaryItems.map(([label, value]) => `
    <article class="summary-card">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </article>
  `).join("");

  els.monitorRecordsList.innerHTML = outingRecords.length
    ? outingRecords.map(monitorRecordCard).join("")
    : emptyState("Belum ada rekod outing hari ini.");
}

function monitorRecordCard(record) {
  const statusDisplay = getContextualStatusDisplay(record);
  return `
    <article class="record-card">
      <div class="record-top">
        <div>
          <h3>${escapeHtml(getRecordName(record) || "-")}</h3>
          <div class="record-meta">${escapeHtml(getRecordId(record))} | ${escapeHtml(record.className || record.kelas || "-")}</div>
        </div>
        <div class="badge-stack">
          <span class="badge badge-${statusDisplay.key}">${statusDisplay.icon} ${escapeHtml(statusDisplay.label)}</span>
        </div>
      </div>
      <div class="record-detail">
        <strong>Jenis:</strong> ${escapeHtml(requestTypeLabel(record.jenis_permohonan))}<br>
        <strong>Tujuan:</strong> ${escapeHtml(record.purpose || record.tujuan || "-")}<br>
        <strong>Lokasi:</strong> ${escapeHtml(record.location || record.lokasi || "-")}<br>
        <strong>Kenderaan:</strong> ${escapeHtml(record.jenis_kenderaan || "-")}<br>
        <strong>Masa Mohon:</strong> ${escapeHtml(formatDisplayDateTime(record.masa_mohon || record.requestedAt))}<br>
        <strong>${escapeHtml(approvalActorLabel(record))}:</strong> ${escapeHtml(record.warden_approve_by || record.approvedBy || "-")}<br>
        <strong>Keluar:</strong> ${escapeHtml(formatDisplayDateTime(record.masa_keluar || record.outAt))}<br>
        <strong>Masuk:</strong> ${escapeHtml(formatDisplayDateTime(record.masa_masuk || record.returnedAt))}<br>
        <strong>Lewat:</strong> ${escapeHtml(record.lewatText || (record.lewat ? "Ya" : "-"))}
      </div>
    </article>
  `;
}

function updateStudentLastUpdated() {
  if (!els.studentLastUpdated) {
    return;
  }

  els.studentLastUpdated.textContent = studentLastUpdatedAt
    ? `Dikemaskini: ${studentLastUpdatedAt.toLocaleTimeString("ms-MY", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`
    : "";
}

function ensureGuardRefreshControls() {
  if (!els.guardApprovedList) {
    return;
  }

  if (!els.guardRefreshButton) {
    const controls = document.createElement("div");
    controls.className = "guard-refresh-panel";
    controls.id = "guardRefreshControls";

    els.guardRefreshButton = document.createElement("button");
    els.guardRefreshButton.className = "secondary-action guard-refresh-button";
    els.guardRefreshButton.id = "guardRefreshButton";
    els.guardRefreshButton.type = "button";
    els.guardRefreshButton.textContent = "Refresh Status";

    els.guardLastUpdated = document.createElement("small");
    els.guardLastUpdated.className = "guard-last-updated";
    els.guardLastUpdated.id = "guardLastUpdated";

    controls.appendChild(els.guardRefreshButton);
    controls.appendChild(els.guardLastUpdated);
    if (els.guardOperationalControls) {
      els.guardOperationalControls.insertBefore(controls, els.guardOperationalControls.firstChild);
    } else {
      els.guardApprovedList.parentNode.insertBefore(controls, els.guardApprovedList);
    }
  }

  if (els.guardRefreshButton.dataset.guardRefreshReady !== "1") {
    els.guardRefreshButton.dataset.guardRefreshReady = "1";
    els.guardRefreshButton.addEventListener("click", () => refreshGuardRecords("button"));
  }
}

function updateGuardLastUpdated() {
  guardLastUpdatedAt = new Date();
  if (els.guardLastUpdated) {
    els.guardLastUpdated.textContent = `Dikemaskini: ${guardLastUpdatedAt.toLocaleTimeString("ms-MY", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    })}`;
  }
}

async function refreshGuardRecords(source) {
  if (!currentSession || currentSession.role !== "guard") {
    return;
  }
  if (isGuardLoading) return false;
  isGuardLoading = true;

  ensureGuardRefreshControls();
  const button = els.guardRefreshButton;
  const originalText = button ? button.textContent : "";

  if (button) {
    button.disabled = true;
    button.textContent = "Memuat semula...";
    globalThis.setButtonLoadingVisualV220?.(button, true);
  }

  try {
    if (isLiveMode) {
      const records = await apiPost("getTodayRecords", buildTodayRecordsAccessPayload());
      outingRecords = records.map(mapLiveRecord);
      render();
      loadProfilePhotoThumbnailsForStudents(outingRecords.filter((record) => record.has_profile_photo).map((record) => record.student_id || record.studentId));
    } else {
      render();
    }
    showSignedInTab("guard");
    updateGuardLastUpdated();
    if (source === "button") {
      showSuccess("Status guard telah dimuat semula.", "Refresh Status");
    }
  } catch (error) {
    console.error("Refresh status Guard gagal.", error);
    showSignedInTab("guard");
    showError("Status guard gagal dimuat semula. Sila cuba lagi.", "Refresh Gagal");
  } finally {
    isGuardLoading = false;
    if (button) {
      button.disabled = false;
      button.textContent = originalText || "Refresh Status";
      globalThis.setButtonLoadingVisualV220?.(button, false);
    }
  }
}

function startGuardAutoRefresh() {
  stopGuardAutoRefresh();
  guardRefreshIntervalId = window.setInterval(() => {
    if (!currentSession || currentSession.role !== "guard" || !isWorkspaceActive(els.appWorkspace)) {
      stopGuardAutoRefresh();
      return;
    }

    refreshGuardRecords("auto");
  }, 30000);
}

function stopGuardAutoRefresh() {
  if (guardRefreshIntervalId) {
    window.clearInterval(guardRefreshIntervalId);
    guardRefreshIntervalId = null;
  }
}

els.requestTypeSelect.addEventListener("change", updateEmergencyFields);

function normalizeStudentSubmissionDateV220(value) {
  const text = String(value || "").trim();
  if (!text) return "";

  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})$/)
    || text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return "";

  const isDisplayDate = text.includes("/");
  const year = Number(isDisplayDate ? match[3] : match[1]);
  const month = Number(match[2]);
  const day = Number(isDisplayDate ? match[1] : match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year
    || date.getUTCMonth() !== month - 1
    || date.getUTCDate() !== day
  ) {
    return "";
  }

  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function buildStudentRequestPayloadV220(student, requestType, selectedConfig) {
  const config = selectedConfig || null;
  const leaveDate = normalizeStudentSubmissionDateV220(
    els.leaveDateInput ? els.leaveDateInput.value : ""
  );
  const isWeekend = requestType === REQUEST_TYPE.weekend;
  const isOvernight = requestType === REQUEST_TYPE.overnight;
  const sameDayOnly = isWeekend || Boolean(config && config.same_day_only === true);
  const hasDepartureDayRule = Boolean(
    config && String(config.departure_allowed_days || "").trim()
  );
  const includeLeaveDate = isWeekend
    || isOvernight
    || Boolean(config && config.require_leave_date === true)
    || hasDepartureDayRule;
  const includeReturnDate = isWeekend
    || isOvernight
    || Boolean(config && config.require_return_date === true);
  const configuredReturnTime = String(config && config.fixed_return_time || "").trim();
  const includeReturnTime = isWeekend
    || isOvernight
    || Boolean(config && config.require_return_time === true)
    || Boolean(configuredReturnTime);
  const returnDate = includeReturnDate
    ? normalizeStudentSubmissionDateV220(
        sameDayOnly
          ? leaveDate
          : (els.returnDateInput ? els.returnDateInput.value : "")
      )
    : "";

  return {
    student_id: student.id,
    no_matrik: student.no_matrik,
    nama: student.name,
    student_email: student.email || "",
    email: student.email || "",
    kelas: student.className,
    jenis_permohonan: requestType,
    tujuan: els.purposeInput.value.trim(),
    lokasi: els.locationInput.value.trim(),
    jenis_kenderaan: els.vehicleTypeSelect.value,
    butiran_kenderaan: els.vehicleDetailInput.value.trim(),
    sebab_kecemasan: els.emergencyReasonInput.value.trim(),
    telefon_waris: els.guardianPhoneInput.value.trim(),
    hubungan_waris: els.guardianRelationSelect.value,
    catatan_kecemasan: els.emergencyNoteInput.value.trim(),
    tarikh: includeLeaveDate ? leaveDate : "",
    hari: includeLeaveDate ? getDayNameFromDateInput(leaveDate) : "",
    tarikh_balik: returnDate,
    hari_balik: getDayNameFromDateInput(returnDate),
    masa_balik_dijangka: includeReturnTime
      ? (isWeekend ? "22:00" : configuredReturnTime || els.expectedReturnTimeInput.value)
      : "",
    masa_keluar_dirancang: config && config.require_departure_time === true && els.plannedDepartureTimeInput
      ? els.plannedDepartureTimeInput.value
      : "",
    lokasi_lat: isLocationPinTypeV248(requestType) && getStudentLocationPinV248() ? getStudentLocationPinV248().lat : "",
    lokasi_lng: isLocationPinTypeV248(requestType) && getStudentLocationPinV248() ? getStudentLocationPinV248().lng : "",
    ...(typeof readSpecialRequestV251 === "function" ? readSpecialRequestV251() : {})
  };
}

els.requestForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (studentRequestSubmissionInFlight) {
    return;
  }

  const requestType = els.requestTypeSelect.value;
  const selectedConfig = getSelectedStudentOutingTypeConfigV200();
  const configValidationMessage = selectedConfig
    ? validateStudentOutingTypeConfigV200(selectedConfig)
    : "";
  if (configValidationMessage) {
    els.studentMessage.textContent = configValidationMessage;
    return;
  }

  const specialRequestMessage = validateSpecialRequestV251();
  if (specialRequestMessage) {
    els.studentMessage.textContent = specialRequestMessage;
    showWarning(specialRequestMessage);
    return;
  }

  const leaveDateKey = els.leaveDateInput && !els.leaveDateInput.disabled ? els.leaveDateInput.value : "";
  if (leaveDateKey && leaveDateKey < getTodayDateInputValue()) {
    els.studentMessage.textContent = "Tarikh keluar telah berlalu. Sila pilih hari ini atau tarikh akan datang.";
    showWarning(els.studentMessage.textContent);
    return;
  }

  if (!isLiveMode && !canSubmitRequest(requestType, new Date())) {
    els.studentMessage.textContent = "Outing Biasa hanya dibuka pada Selasa/Rabu selepas 5:00 PM. Hanya permohonan Kecemasan boleh dihantar sekarang.";
    return;
  }

  if (
    requestType === REQUEST_TYPE.emergency
    && (!selectedConfig || selectedConfig.require_emergency_reason === true)
    && !els.emergencyReasonInput.value.trim()
  ) {
    els.studentMessage.textContent = "Sila isi Sebab Kecemasan sebelum menghantar permohonan Kecemasan.";
    return;
  }

if (requestType === REQUEST_TYPE.weekend && (!selectedConfig || selectedConfig.require_leave_date === true)) {
  const leaveDate = els.leaveDateInput
    ? els.leaveDateInput.value
    : "";

  if (!leaveDate) {
    els.studentMessage.textContent = "Sila pilih tarikh Outing Sabtu / Ahad.";
    return;
  }


  const selectedDate = new Date(`${leaveDate}T12:00:00`);
  const selectedDay = selectedDate.getDay();
  const isWeekendDate = selectedDay === 0 || selectedDay === 6;

  if (!isWeekendDate) {
    els.studentMessage.textContent = "Tarikh Outing Sabtu / Ahad mestilah pada hari Sabtu atau Ahad.";
    return;
  }
}

const student = currentSession && currentSession.role === "student"
  ? currentSession.user
  : null;

if (!student) {
  els.studentMessage.textContent = "Sila masuk sebagai Pelajar dahulu.";
  return;
}

  if (outingRecords.some((record) => isRecordForCurrentStudent(record) && isActiveStudentRequest(record))) {
    els.studentMessage.textContent = "Anda sudah mempunyai permohonan aktif hari ini. Sila semak status di bawah.";
    renderStudent();
    return;
  }

  setStudentRequestSubmitting(true, "Menghantar permohonan...");

  if (isLiveMode) {
    try {
      const payload = buildStudentRequestPayloadV220(student, requestType, selectedConfig);
      const savedRecord = await apiPost("submitRequest", payload);
      els.requestForm.reset();
      if (typeof window !== "undefined" && window.ituLocationPin) window.ituLocationPin.reset();
      updateEmergencyFields();
      els.studentMessage.textContent = `Permohonan ${savedRecord.request_id || savedRecord.id} telah dihantar dan sedang menunggu kelulusan warden.`;
      await loadTodayRecords();
      renderStudent();
    } catch (error) {
      els.studentMessage.textContent = error.message;
    } finally {
      setStudentRequestSubmitting(false);
    }
    return;
  }

  try {
    const record = {
      id: createRequestId(),
      studentId: student.id,
      no_matrik: student.no_matrik,
      studentName: student.name,
      className: student.className,
      gender: student.gender,
      jenis_permohonan: requestType,
      purpose: els.purposeInput.value.trim(),
      location: els.locationInput.value.trim(),
      jenis_kenderaan: els.vehicleTypeSelect.value,
      butiran_kenderaan: els.vehicleDetailInput.value.trim(),
      ...readSpecialRequestV251(),
      permintaan_status: readSpecialRequestV251().permintaan_khas ? "MENUNGGU" : "",
      sebab_kecemasan: els.emergencyReasonInput.value.trim(),
      telefon_waris: els.guardianPhoneInput.value.trim(),
      hubungan_waris: els.guardianRelationSelect.value,
      catatan_kecemasan: els.emergencyNoteInput.value.trim(),
      status: STATUS.pending,
      lewat: false,
      requestedAt: new Date(),
      approvedAt: null,
      rejectedAt: null,
      outAt: null,
      returnedAt: null,
      approvedBy: "",
      rejectedBy: "",
      guardOutBy: "",
      guardInBy: ""
    };

    outingRecords.unshift(record);
    els.requestForm.reset();
      if (typeof window !== "undefined" && window.ituLocationPin) window.ituLocationPin.reset();
    updateEmergencyFields();
    els.studentMessage.textContent = `Permohonan ${record.id} telah dihantar dan sedang menunggu kelulusan warden.`;
    render();
  } finally {
    setStudentRequestSubmitting(false);
  }
});

function showLoginPanel(role) {
  deactivatePublicMonitoringPanelV200();
  hideLoginPanels();
  els.studentLoginMessage.textContent = "";
  if (els.roleGrid && typeof els.roleGrid.querySelectorAll === "function") {
    els.roleGrid.querySelectorAll("[data-role-choice]").forEach((button) => {
      const active = button.dataset.roleChoice === role;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  if (role === "student") {
    els.studentLoginPanel.classList.add("active");
    return;
  }

  if (role === "warden") {
    els.wardenLoginPanel.classList.add("active");
    return;
  }

  if (role === "guard") {
    els.guardLoginPanel.classList.add("active");
  }
}

function hideLoginPanels() {
  els.studentLoginPanel.classList.remove("active");
  els.wardenLoginPanel.classList.remove("active");
  els.guardLoginPanel.classList.remove("active");
  els.matricInput.value = "";
  if (els.wardenPinInput) els.wardenPinInput.value = "";
  if (els.guardPinInput) els.guardPinInput.value = "";
  if (els.wardenLoginMessage) els.wardenLoginMessage.textContent = "";
  if (els.guardLoginMessage) els.guardLoginMessage.textContent = "";
}

function startSession(role, user) {
  if (role === "warden" || role === "guard") {
    clearStaffLoginSuccessFeedback();
  }
  // Mock frontend access only. Real GAS backend must validate role and identity later.
  stopStudentAutoRefresh();
  stopGuardAutoRefresh();
  deactivatePublicMonitoringPanelV200();
  staffCurrentHostelRosterV240 = null;
  currentSession = { role, user };
  if (isLiveMode) {
    outingRecords = [];
    wardenHasLoadedOnce = false;
  }
  els.accessScreen.classList.add("hidden");
  els.appWorkspace.classList.add("active");
  els.sessionRole.textContent = roleLabel(role);
  els.sessionName.textContent = user.name;
  applyRoleView();
  render();
  if (typeof loadAnnouncementBannerV1 === "function") loadAnnouncementBannerV1();
  let initialRecordsRequest = null;
  if (role === "student") {
    studentAnnualSummary = null;
    initialRecordsRequest = Promise.resolve(refreshStudentLiveRecords(true));
    initialRecordsRequest.catch(() => {});
    startStudentAutoRefresh();
  }
  if (role === "guard") {
    refreshGuardRecords("login");
    startGuardAutoRefresh();
  }
  if ((role === "warden" || role === "guard") && typeof loadOperationalOutingTypesV220 === "function") {
    loadOperationalOutingTypesV220();
  }
  return initialRecordsRequest;
}

async function loadOperationalOutingTypesV220() {
  try {
    const rows = await apiGet("getOutingTypes");
    setOperationalOutingTypesV220(rows);
    if (currentSession && currentSession.role === "warden") {
      renderWardenSemesterChecklist(outingRecords);
    }
  } catch (error) {
    if (typeof buildLegacyStudentOutingTypesV200 === "function") {
      operationalOutingTypesV220 = buildLegacyStudentOutingTypesV200();
    }
  }
}

function applyRoleView() {
  // Frontend hiding is not real security; it only helps mock UI testing.
  const allowedTabs = {
    student: ["pelajar"],
    warden: ["warden", "dashboard"],
    guard: ["guard"]
  }[currentSession.role];

  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("hidden", !allowedTabs.includes(button.dataset.tab));
    button.classList.remove("active");
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.remove("active");
  });

  const firstTab = allowedTabs[0];
  document.querySelector(`[data-tab="${firstTab}"]`).classList.add("active");
  document.querySelector(`#${firstTab}`).classList.add("active");

  if (currentSession.role === "student") {
    els.loggedStudentName.textContent = currentSession.user.name;
    els.loggedStudentMeta.textContent = `${currentSession.user.no_matrik} | ${currentSession.user.className} | ${currentSession.user.gender}`;
  }
}

function roleLabel(role) {
  if (role === "student") return "Pelajar";
  if (role === "warden") return "Warden";
  if (role === "guard") return "Guard";
  return "-";
}

function updateEmergencyFields() {
  const isEmergency = els.requestTypeSelect.value === REQUEST_TYPE.emergency;
  els.emergencyFields.classList.toggle("active", isEmergency);
  els.emergencyReasonInput.required = isEmergency;

  if (!isEmergency) {
    els.emergencyReasonInput.value = "";
    els.guardianPhoneInput.value = "";
    els.guardianRelationSelect.value = "";
    els.emergencyNoteInput.value = "";
  }
}

function createRequestId() {
  const today = new Date();
  const dateCode = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("");
  const runningNumber = String(nextRequestNumber).padStart(3, "0");
  nextRequestNumber += 1;
  return `OUT-${dateCode}-${runningNumber}`;
}

function populateStudents() {
  renderStudentDropdownState(students);
}

function populateStaff() {
  els.wardenSelect.innerHTML = wardens.length
    ? wardens
        .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`)
        .join("")
    : '<option value="">Memuatkan senarai Warden / HEP...</option>';

  els.guardSelect.innerHTML = guards.length
    ? guards
        .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`)
        .join("")
    : '<option value="">Memuatkan senarai Guard...</option>';
  els.wardenSelect.disabled = !wardens.length;
  els.guardSelect.disabled = !guards.length;
}

function updateClock() {
  const now = new Date();
  els.todayDate.textContent = now.toLocaleDateString("ms-MY", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  els.todayDay.textContent = now.toLocaleDateString("ms-MY", { weekday: "long" });
  els.currentTime.textContent = now.toLocaleTimeString("ms-MY", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  updateRuleNotice(now);
  render();
}

function updateRuleNotice(now) {
  const isOpen = isApplicationOpen(now);
  els.ruleNotice.classList.toggle("ok", isOpen);
  els.ruleNotice.textContent = isOpen
    ? "Outing Biasa dibuka sekarang. Permohonan Kecemasan boleh dihantar bila-bila masa dan tetap perlu kelulusan warden."
    : "Outing Biasa belum dibuka. Permohonan biasa hanya Selasa/Rabu selepas 5:00 PM. Permohonan Kecemasan masih boleh dihantar untuk kelulusan warden.";
}

function canSubmitRequest(requestType, date) {
  return (
    requestType === REQUEST_TYPE.emergency ||
    requestType === REQUEST_TYPE.weekend ||
    isApplicationOpen(date)
  );
}

function isApplicationOpen(date) {
  const day = date.getDay();
  const hour = date.getHours();
  const isTuesdayOrWednesday = day === 2 || day === 3;
  return isTuesdayOrWednesday && hour >= 17;
}

function isAfterReturnLimit(date) {
  return date.getHours() > 22 || (date.getHours() === 22 && date.getMinutes() > 0);
}

function render() {
  renderStudent();
  renderWarden();
  renderGuard();
  renderDashboard();
}

function renderStudent() {
  if (!currentSession || currentSession.role !== "student") {
    return;
  }

  ensureStudentRefreshControls();
  updateStudentLastUpdated();
  updateStudentSubmitAvailability();
  renderStudentAnnualSummary();

  const studentRecords = outingRecords.filter(isRecordForCurrentStudent);
  debugStudentRecords(studentRecords);
  els.studentRecordsList.innerHTML = studentRecords.length
    ? studentRecords.map((record) => studentStatusCard(record)).join("")
    : emptyState("Belum ada rekod permohonan untuk pelajar ini.");
}

function updateStudentSubmitAvailability() {
  if (!currentSession || currentSession.role !== "student") {
    return;
  }

  const hasActiveRequest = outingRecords.some((record) => (
    isRecordForCurrentStudent(record) && isActiveStudentRequest(record)
  ));
  const submitButton = els.requestForm.querySelector('button[type="submit"]');

  if (submitButton) {
    submitButton.disabled = hasActiveRequest;
  }

  if (hasActiveRequest && (!els.studentMessage.textContent || els.studentMessage.textContent === "Anda sudah mempunyai permohonan aktif hari ini. Sila semak status di bawah.")) {
    els.studentMessage.textContent = "Anda sudah mempunyai permohonan aktif hari ini. Sila semak status di bawah.";
  } else if (els.studentMessage.textContent === "Anda sudah mempunyai permohonan aktif hari ini. Sila semak status di bawah.") {
    els.studentMessage.textContent = "";
  }
}

function isActiveStudentRequest(record) {
  const status = record.rawStatus || reverseDisplayStatus(record.status);
  return ["MENUNGGU_KELULUSAN", "DILULUSKAN_WARDEN", "KELUAR"].includes(status);
}

function setStudentRequestSubmitting(isSubmitting, message) {
  studentRequestSubmissionInFlight = Boolean(isSubmitting);
  const submitButton = els.requestForm
    ? els.requestForm.querySelector('button[type="submit"]')
    : null;

  if (submitButton) {
    if (studentRequestSubmissionInFlight && !studentSubmitButtonContentState) {
      studentSubmitButtonContentState = {
        button: submitButton,
        childNodes: Array.from(submitButton.childNodes),
        hadAriaBusy: submitButton.hasAttribute("aria-busy"),
        ariaBusy: submitButton.getAttribute("aria-busy")
      };

      const spinner = document.createElement("span");
      spinner.className = "student-submit-spinner";
      spinner.setAttribute("aria-hidden", "true");
      const loadingLabel = document.createElement("span");
      loadingLabel.className = "student-submit-loading-label";
      loadingLabel.textContent = "Menghantar...";
      submitButton.replaceChildren(spinner, loadingLabel);
    } else if (!studentRequestSubmissionInFlight && studentSubmitButtonContentState) {
      const originalState = studentSubmitButtonContentState;
      originalState.button.replaceChildren(...originalState.childNodes);
      if (originalState.hadAriaBusy) {
        originalState.button.setAttribute("aria-busy", originalState.ariaBusy);
      } else {
        originalState.button.removeAttribute("aria-busy");
      }
      studentSubmitButtonContentState = null;
    }

    submitButton.classList.toggle("is-loading", studentRequestSubmissionInFlight);
    submitButton.disabled = studentRequestSubmissionInFlight;
    if (studentRequestSubmissionInFlight) {
      submitButton.setAttribute("aria-busy", "true");
    }
  }

  if (studentRequestSubmissionInFlight && message && els.studentMessage) {
    els.studentMessage.textContent = message;
  }

  if (!studentRequestSubmissionInFlight) {
    updateStudentSubmitState();
  }
}

function getRecordId(record) {
  return record ? record.request_id || record.id || "" : "";
}

function getRecordStudentId(record) {
  return record ? record.student_id || record.studentId || (record.student && record.student.student_id) || "" : "";
}

function getRecordNoMatrik(record) {
  return record ? record.no_matrik || record.noMatrik || (record.student && record.student.no_matrik) || "" : "";
}

function getRecordName(record) {
  return record ? record.nama || record.name || record.studentName || (record.student && record.student.nama) || "" : "";
}

function getCurrentStudent() {
  return currentSession && currentSession.role === "student" ? currentSession.user : null;
}

function getCurrentStudentId() {
  const currentStudent = getCurrentStudent();
  return currentStudent ? currentStudent.student_id || currentStudent.studentId || currentStudent.id || "" : "";
}

function getCurrentStudentNoMatrik() {
  const currentStudent = getCurrentStudent();
  return currentStudent ? currentStudent.no_matrik || currentStudent.noMatrik || "" : "";
}

function getCurrentStudentName() {
  const currentStudent = getCurrentStudent();
  return currentStudent ? currentStudent.nama || currentStudent.name || "" : "";
}

function isRecordForCurrentStudent(record) {
  const recordStudentId = normalizeValue(getRecordStudentId(record));
  const recordNoMatrik = normalizeValue(getRecordNoMatrik(record));
  const recordName = normalizeValue(getRecordName(record));
  const currentStudentId = normalizeValue(getCurrentStudentId());
  const currentNoMatrik = normalizeValue(getCurrentStudentNoMatrik());
  const currentName = normalizeValue(getCurrentStudentName());

  return Boolean(
    (recordStudentId && currentStudentId && recordStudentId === currentStudentId) ||
    (recordNoMatrik && currentNoMatrik && recordNoMatrik === currentNoMatrik) ||
    (recordName && currentName && recordName === currentName)
  );
}

function debugStudentRecords(studentRecords) {
  if (!DEBUG_STUDENT_RECORDS) {
    return;
  }

  console.debug("Student record refresh completed.");
}

function isRecordForStudent(record, student) {
  if (!record || !student) {
    return false;
  }

  const recordStudentId = getRecordStudentId(record);
  const recordMatric = getRecordNoMatrik(record);
  const recordName = getRecordName(record);
  const studentId = student.student_id || student.studentId || student.id || "";
  const studentMatric = student.no_matrik || student.noMatrik || "";
  const studentName = student.nama || student.name || "";

  return (
    (recordStudentId && studentId && normalizeValue(recordStudentId) === normalizeValue(studentId)) ||
    (recordMatric && studentMatric && normalizeValue(recordMatric) === normalizeValue(studentMatric)) ||
    (recordName && studentName && normalizeValue(recordName) === normalizeValue(studentName))
  );
}

function studentStatusCard(record) {
  const statusInfo = studentStatusInfo(record);
  const operationalGuidance = studentOperationalGuidanceHtml(record, new Date());
  const emergencyDetail = emergencyDetailHtml(record);
  const wardenDetail = record.warden_approve_by || record.approvedBy
    ? `<br><strong>${escapeHtml(approvalActorLabel(record))}:</strong> ${escapeHtml(record.warden_approve_by || record.approvedBy)}`
    : "";
  const approvalTime = record.masa_approve || record.approvedAt
    ? `<br><strong>Masa Kelulusan:</strong> ${escapeHtml(formatDisplayDateTime(record.masa_approve || record.approvedAt))}`
    : "";
  const outDetail = record.guard_keluar_by || record.guardOutBy
    ? `<br><strong>Guard Keluar:</strong> ${escapeHtml(record.guard_keluar_by || record.guardOutBy)}`
    : "";
  const outTime = record.masa_keluar || record.outAt
    ? `<br><strong>Masa Keluar:</strong> ${escapeHtml(formatDisplayDateTime(record.masa_keluar || record.outAt))}`
    : "";
  const inDetail = record.guard_masuk_by || record.guardInBy
    ? `<br><strong>Guard Masuk:</strong> ${escapeHtml(record.guard_masuk_by || record.guardInBy)}`
    : "";
  const inTime = record.masa_masuk || record.returnedAt
    ? `<br><strong>Masa Masuk:</strong> ${escapeHtml(formatDisplayDateTime(record.masa_masuk || record.returnedAt))}`
    : "";
  const noteDetail = record.catatan
    ? `<br><strong>Catatan:</strong> ${escapeHtml(record.catatan)}`
    : "";
  const vehicleDetail = record.butiran_kenderaan
    ? `<br><strong>Butiran Kenderaan:</strong> ${escapeHtml(record.butiran_kenderaan)}`
    : "";
  const cancelAction = canStudentCancelRequest(record)
    ? `<div class="record-actions student-cancel-card-actions"><button class="danger-action" type="button" data-student-cancel="${escapeHtml(getRecordId(record))}">Batal Permohonan</button></div>`
    : "";
  const departureConfirmationAction = typeof studentDepartureConfirmationActionHtml === "function"
    ? studentDepartureConfirmationActionHtml(record)
    : "";
  const selfieProof = returnSelfieProofHtml(record);

  return `
    <article class="record-card student-current-card" data-student-current-record="${escapeHtml(getRecordId(record))}">
      <div class="record-top">
        <div>
          <h3>${escapeHtml(getRecordId(record))}</h3>
          <div class="record-meta">${escapeHtml(requestTypeLabel(record.jenis_permohonan))} | ${escapeHtml(record.className || record.kelas || "-")}</div>
        </div>
        <div class="badge-stack">
          <span class="badge ${statusInfo.badgeClass}">${escapeHtml(statusInfo.badge)}</span>
          <span class="student-lifecycle-label">Lifecycle: ${escapeHtml(statusInfo.badge)}</span>
        </div>
      </div>
      <p class="record-detail"><strong>Status Semasa:</strong> ${escapeHtml(statusInfo.message)}</p>
      ${operationalGuidance}
      <div class="record-detail">
        <strong>Tujuan:</strong> ${escapeHtml(record.purpose || record.tujuan || "-")}<br>
        <strong>Lokasi:</strong> ${escapeHtml(record.location || record.lokasi || "-")}<br>
        <strong>Kenderaan:</strong> ${escapeHtml(record.jenis_kenderaan || "-")}
        ${vehicleDetail}
        ${typeof studentTimingDetailHtmlV252 === "function" ? studentTimingDetailHtmlV252(record) : ""}
        ${emergencyDetail}
        ${wardenDetail}
        ${approvalTime}
        ${outDetail}
        ${outTime}
        ${inDetail}
        ${inTime}
        ${noteDetail}
      </div>
      ${typeof specialRequestHtmlV251 === "function" ? specialRequestHtmlV251(record) : ""}
      ${typeof ridePlateActionHtmlV254 === "function" ? ridePlateActionHtmlV254(record) : ""}
      <div class="record-times">
        <span>Mohon: ${escapeHtml(formatDisplayDateTime(record.masa_mohon || record.requestedAt))}</span>
        <span>Status: ${escapeHtml(statusInfo.badge)}</span>
      </div>
      ${selfieProof}
      ${departureConfirmationAction}
      ${cancelAction}
    </article>
  `;
}

function studentDepartureConfirmationActionHtml(record) {
  if (!isNoGuardDepartureEnabledForRecord(record)) return "";
  if (studentLifecycleStatus(record) !== "DILULUSKAN_WARDEN") return "";
  if (record.departure_confirmation_pending) {
    return `<div class="notice" role="status">Menunggu Pengesahan Keluar oleh Warden</div>`;
  }
  return `
    <div class="record-actions student-departure-confirmation-actions">
      <button class="secondary-action" type="button" data-request-departure-confirmation="${escapeHtml(getRecordId(record))}">Mohon Pengesahan Keluar</button>
    </div>
  `;
}

function isNoGuardDepartureEnabledForRecord(record) {
  return Boolean(record && record.no_guard_departure_enabled === true) ||
    Boolean(ALLOW_MOCK_MODE && mockNoGuardDepartureEnabled);
}

function bindStudentDepartureConfirmationControls() {
  if (!els.studentCurrentStatus) return;
  els.studentCurrentStatus.querySelectorAll("[data-request-departure-confirmation]").forEach((button) => {
    button.addEventListener("click", () => requestStudentDepartureConfirmation(button.dataset.requestDepartureConfirmation, button));
  });
}

async function requestStudentDepartureConfirmation(requestId, button) {
  if (!currentSession || currentSession.role !== "student" || departureConfirmationActionLocks[requestId]) return;
  const record = findRecordById(requestId);
  if (!record || !isNoGuardDepartureEnabledForRecord(record) || !isRecordForCurrentStudent(record) || studentLifecycleStatus(record) !== "DILULUSKAN_WARDEN") {
    showWarning("Permohonan ini tidak lagi layak untuk pengesahan keluar Warden.");
    return;
  }
  departureConfirmationActionLocks[requestId] = "student";
  const loadingState = setOperationalActionLoading(button, "Memohon...");
  try {
    if (isLiveMode) {
      const user = currentSession.user || {};
      await apiPost("requestDepartureConfirmation", {
        request_id: requestId,
        student_id: user.student_id || user.studentId || user.id || "",
        no_matrik: user.no_matrik || user.noMatrik || ""
      });
      await loadTodayRecords();
    } else {
      updateLocalRecord(requestId, (current) => ({
        ...current,
        departure_confirmation_pending: true,
        departure_confirmation_requested_at: new Date()
      }));
    }
    showSuccess("Permohonan pengesahan keluar telah dihantar kepada Warden.", "Menunggu Pengesahan Keluar");
  } catch (error) {
    showError(error.message || "Permohonan pengesahan keluar gagal.", "Tindakan Gagal");
  } finally {
    clearOperationalActionLoading(loadingState);
    delete departureConfirmationActionLocks[requestId];
  }
}

function studentStatusInfo(record) {
  const status = record.rawStatus || reverseDisplayStatus(record.status);

  if (status === "MENUNGGU_KELULUSAN") {
    return {
      badge: "Menunggu Kelulusan Warden",
      badgeClass: "badge-pending",
      message: "Permohonan anda sedang menunggu tindakan Warden."
    };
  }

  if (status === "DILULUSKAN_WARDEN") {
    const noGuardEnabled = isNoGuardDepartureEnabledForRecord(record);
    const departurePending = record.departure_confirmation_pending === true;

    return {
      badge: approvalStatusLabel(record),
      badgeClass: "badge-approved",
      message: departurePending
        ? "Permohonan pengesahan keluar tanpa Guard sedang menunggu tindakan Warden."
        : noGuardEnabled
          ? "Anda sudah dibenarkan keluar. Sila lapor kepada Guard untuk pengesahan keluar. Jika Guard tiada, gunakan Mohon Pengesahan Keluar untuk pengesahan Warden."
          : "Anda sudah dibenarkan keluar. Sila lapor kepada Guard untuk pengesahan keluar."
    };
  }

  if (status === "DITOLAK_WARDEN") {
    return {
      badge: "Ditolak Warden",
      badgeClass: "badge-rejected",
      message: "Permohonan tidak diluluskan. Sila rujuk warden bertugas."
    };
  }

  if (status === "KELUAR") {
    const guardCheckout = Boolean(record.guard_keluar_by || record.guardOutBy);
    const wardenRemoteCheckout =
      !guardCheckout &&
      Boolean(record.departure_confirmation_requested_at);

    return {
      badge: "Sedang Outing",
      badgeClass: "badge-out",
      message: guardCheckout
        ? "Anda telah disahkan keluar oleh Guard."
        : wardenRemoteCheckout
          ? "Anda telah disahkan keluar oleh Warden."
          : "Anda telah disahkan keluar."
    };
  }

  if (status === "SELESAI") {
    const isLate = record.lewat === true || record.lewatText === "Ya";
    return {
      badge: isLate ? "Selesai - Lewat" : "Selesai",
      badgeClass: isLate ? "badge-late" : "badge-returned",
      message: isLate ? "Permohonan selesai, tetapi rekod masuk ditanda lewat." : "Permohonan selesai."
    };
  }

  if (status === "DIBATALKAN_PELAJAR") {
    return {
      badge: "Dibatalkan oleh Pelajar",
      badgeClass: "badge-cancelled",
      message: "Permohonan ini telah dibatalkan oleh pelajar."
    };
  }

  if (status === "DITUTUP_ADMIN") {
    return {
      badge: "Ditutup Admin",
      badgeClass: "badge-cancelled",
      message: "Rekod ini telah ditutup oleh Admin."
    };
  }

  return {
    badge: record.status || "Status Tidak Diketahui",
    badgeClass: badgeClass(record.status),
    message: "Sila semak status permohonan anda."
  };
}

function studentLifecycleStatus(record) {
  return String(record && (record.rawStatus || reverseDisplayStatus(record.status)) || "").trim().toUpperCase();
}

function getStudentOperationalUrgency(record) {
  const urgency = record && record.operational_urgency;
  return urgency && typeof urgency === "object" ? urgency : null;
}

function formatStudentOperationalDuration(milliseconds, mode) {
  const value = Math.max(0, Number(milliseconds) || 0);
  if (mode === "remaining" && value < 60000) return "Kurang 1 minit";
  const totalMinutes = mode === "remaining"
    ? Math.max(1, Math.ceil(value / 60000))
    : Math.max(1, Math.floor(value / 60000));
  if (totalMinutes < 60) return `${totalMinutes} minit`;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes ? `${hours} jam ${minutes} minit` : `${hours} jam`;
}

function formatStudentMalaysiaTime(value) {
  const date = parseFlexibleDate(value);
  if (!date) return "-";
  const parts = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "Asia/Kuala_Lumpur"
  }).formatToParts(date).reduce((result, part) => {
    if (part.type !== "literal") result[part.type] = part.value;
    return result;
  }, {});
  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  const displayHour = hour % 12 || 12;
  const totalMinutes = (hour * 60) + minute;
  const daypart = totalMinutes >= 60 && totalMinutes < 720
    ? "Pagi"
    : totalMinutes >= 720 && totalMinutes < 780
      ? "Tengah Hari"
      : totalMinutes >= 780 && totalMinutes < 1140
        ? "Petang"
        : "Malam";
  return `${displayHour}:${String(minute).padStart(2, "0")} ${daypart}`;
}

function isSameMalaysiaDate(valueA, valueB) {
  const dateA = parseFlexibleDate(valueA);
  const dateB = parseFlexibleDate(valueB);
  if (!dateA || !dateB) return false;
  const formatter = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Kuala_Lumpur"
  });
  return formatter.format(dateA) === formatter.format(dateB);
}

function formatStudentExpectedReturn(expectedReturnAt, now) {
  const expected = parseFlexibleDate(expectedReturnAt);
  if (!expected) return "-";
  const evaluatedNow = parseFlexibleDate(now) || new Date();
  const timeText = formatStudentMalaysiaTime(expected);
  return isSameMalaysiaDate(expected, evaluatedNow)
    ? timeText
    : `${formatDisplayDate(expected)}, ${timeText}`;
}

function studentNextActionMessage(actionCode, urgencyState) {
  const messages = {
    NONE: "Pastikan anda kembali sebelum waktu pulang.",
    PREPARE_RETURN: "Sila bersedia untuk kembali ke asrama.",
    RETURN_NOW: "Sila kembali ke asrama dan lapor kepada Guard.",
    FOLLOW_UP: "Sila kembali segera dan hubungi Warden jika terdapat masalah.",
    ACTION_REQUIRED: "Sila kembali segera dan hubungi Warden/HEP.",
    REVIEW_TIMING: "Sila rujuk Warden/HEP jika maklumat ini tidak betul."
  };
  if (messages[actionCode]) return messages[actionCode];
  return urgencyState === "DUE_SOON"
    ? messages.PREPARE_RETURN
    : urgencyState === "LATE"
      ? messages.RETURN_NOW
      : urgencyState === "CRITICAL"
        ? messages.FOLLOW_UP
        : urgencyState === "ACTION_REQUIRED"
          ? messages.ACTION_REQUIRED
          : messages.NONE;
}

function studentUrgencyPresentation(state) {
  return {
    NORMAL: { className: "normal", icon: "✓", title: "ANDA SEDANG BERADA DI LUAR", expectedLabel: "Waktu pulang", durationLabel: "Baki", statusText: "Masih dalam tempoh dibenarkan." },
    DUE_SOON: { className: "due-soon", icon: "◷", title: "MASA PULANG HAMPIR TIBA", expectedLabel: "Waktu pulang", durationLabel: "Baki", statusText: "Waktu pulang semakin hampir." },
    LATE: { className: "late", icon: "!", title: "ANDA TELAH LEWAT", expectedLabel: "Sepatutnya pulang", durationLabel: "Lewat", statusText: "Waktu pulang telah berlalu." },
    CRITICAL: { className: "critical", icon: "!", title: "LEWAT — PERLU TINDAKAN", expectedLabel: "Sepatutnya pulang", durationLabel: "Lewat", statusText: "Kepulangan anda memerlukan tindakan segera." },
    ACTION_REQUIRED: { className: "action-required", icon: "!!", title: "TINDAKAN SEGERA DIPERLUKAN", expectedLabel: "Sepatutnya pulang", durationLabel: "Lewat", statusText: "Sila ambil tindakan sekarang." }
  }[state] || null;
}

function studentLifecycleGuidanceHtml(record) {
  const status = studentLifecycleStatus(record);
  if (status === "MENUNGGU_KELULUSAN") {
    const requestedTime = record.masa_mohon || record.requestedAt
      ? `<div class="student-guidance-fact"><span>Dimohon</span><strong>${escapeHtml(formatStudentMalaysiaTime(record.masa_mohon || record.requestedAt))}</strong></div>`
      : "";
    return `
      <section class="student-lifecycle-guidance" aria-label="Panduan permohonan">
        <strong class="student-urgency-title">MENUNGGU KELULUSAN</strong>
        <p>Permohonan anda sedang menunggu tindakan Warden.</p>
        ${requestedTime}
      </section>
    `;
  }
  if (status === "DILULUSKAN_WARDEN") {
    const departureTime = String(record.earliest_departure_time || "").trim();
    const departureDisplay = /^([01]?\d|2[0-3]):[0-5]\d$/.test(departureTime)
      ? `<div class="student-guidance-fact"><span>Masa keluar dibenarkan</span><strong>${escapeHtml(formatStudentMalaysiaTime(`2000-01-01T${departureTime}:00+08:00`))}</strong></div>`
      : "";
    return `
      <section class="student-lifecycle-guidance" aria-label="Panduan permohonan diluluskan">
        <strong class="student-urgency-title">PERMOHONAN DILULUSKAN</strong>
        <p>Anda sudah dibenarkan keluar.</p>
        ${departureDisplay}
        <p class="student-next-action"><strong>Seterusnya:</strong> Sila lapor kepada Guard untuk pengesahan keluar.</p>
      </section>
    `;
  }
  if (status === "SELESAI") {
    const returnedTime = record.masa_masuk || record.returnedAt
      ? `<div class="student-guidance-fact"><span>Masa masuk</span><strong>${escapeHtml(formatStudentMalaysiaTime(record.masa_masuk || record.returnedAt))}</strong></div>`
      : "";
    const lateNote = record.lewat === true || record.lewatText === "Ya"
      ? `<p class="student-completed-late-note">Rekod kepulangan ditanda lewat.</p>`
      : "";
    return `
      <section class="student-lifecycle-guidance student-completed-guidance" aria-label="Kepulangan disahkan">
        <strong class="student-urgency-title">KEPULANGAN DISAHKAN</strong>
        ${returnedTime}
        ${lateNote}
      </section>
    `;
  }
  return "";
}

function studentOperationalGuidanceHtml(record, now) {
  const status = studentLifecycleStatus(record);
  if (status !== "KELUAR") return studentLifecycleGuidanceHtml(record);
  const urgency = getStudentOperationalUrgency(record);
  if (!urgency || urgency.needs_review === true || urgency.timing_valid === false) {
    return `
      <section class="student-operational-guidance student-status-review" aria-label="Maklumat waktu pulang perlu disemak">
        <strong class="student-urgency-title">ⓘ MAKLUMAT WAKTU PULANG PERLU DISEMAK</strong>
        <p>Sistem tidak dapat menentukan waktu pulang dengan tepat.</p>
        <p class="student-next-action">${escapeHtml(studentNextActionMessage("REVIEW_TIMING"))}</p>
      </section>
    `;
  }
  const presentation = studentUrgencyPresentation(String(urgency.state || "").toUpperCase());
  const expected = parseFlexibleDate(urgency.expected_return_at);
  if (!presentation || !expected) {
    return `
      <section class="student-operational-guidance student-status-review" aria-label="Maklumat waktu pulang perlu disemak">
        <strong class="student-urgency-title">ⓘ MAKLUMAT WAKTU PULANG PERLU DISEMAK</strong>
        <p>Sistem tidak dapat menentukan waktu pulang dengan tepat.</p>
        <p class="student-next-action">${escapeHtml(studentNextActionMessage("REVIEW_TIMING"))}</p>
      </section>
    `;
  }
  const evaluatedNow = parseFlexibleDate(now) || new Date();
  const isRemaining = urgency.state === "NORMAL" || urgency.state === "DUE_SOON";
  const durationMode = isRemaining ? "remaining" : "late";
  const durationMs = isRemaining
    ? Math.max(0, expected.getTime() - evaluatedNow.getTime())
    : Math.max(0, evaluatedNow.getTime() - expected.getTime());
  const expectedLabel = isSameMalaysiaDate(expected, evaluatedNow) ? presentation.expectedLabel : "Dijangka pulang";
  const outTime = record.masa_keluar || record.outAt
    ? `<div class="student-guidance-fact"><span>Keluar</span><strong>${escapeHtml(formatStudentMalaysiaTime(record.masa_keluar || record.outAt))}</strong></div>`
    : "";
  const transitionAt = urgency.next_transition_at || "";
  const transitionKey = `${getRecordId(record)}|${transitionAt}`;
  return `
    <section class="student-operational-guidance student-status-${presentation.className}" aria-label="Panduan waktu pulang" data-student-urgency-transition-key="${escapeHtml(transitionKey)}">
      <strong class="student-urgency-title"><span aria-hidden="true">${presentation.icon}</span> ${presentation.title}</strong>
      <div class="student-urgency-facts">
        ${outTime}
        <div class="student-guidance-fact"><span>${expectedLabel}</span><strong>${escapeHtml(formatStudentExpectedReturn(expected, evaluatedNow))}</strong></div>
        <div class="student-guidance-fact student-urgency-duration">
          <span>${presentation.durationLabel}</span>
          <strong data-student-urgency-countdown data-expected-return-at="${escapeHtml(urgency.expected_return_at)}" data-duration-mode="${durationMode}" data-next-transition-at="${escapeHtml(transitionAt)}">${escapeHtml(formatStudentOperationalDuration(durationMs, durationMode))}</strong>
        </div>
      </div>
      <p class="student-urgency-status">${presentation.statusText}</p>
      <p class="student-next-action">${escapeHtml(studentNextActionMessage(urgency.next_action_code, urgency.state))}</p>
    </section>
  `;
}

function updateStudentUrgencyDisplay(now) {
  if (!currentSession || currentSession.role !== "student" || !els.studentCurrentStatus) return false;
  const evaluatedNow = parseFlexibleDate(now) || new Date();
  const countdowns = els.studentCurrentStatus.querySelectorAll("[data-student-urgency-countdown]");
  let transitionRefreshStarted = false;
  countdowns.forEach((countdown) => {
    const expected = parseFlexibleDate(countdown.dataset.expectedReturnAt);
    const durationMode = countdown.dataset.durationMode === "late" ? "late" : "remaining";
    if (expected) {
      const durationMs = durationMode === "remaining"
        ? Math.max(0, expected.getTime() - evaluatedNow.getTime())
        : Math.max(0, evaluatedNow.getTime() - expected.getTime());
      countdown.textContent = formatStudentOperationalDuration(durationMs, durationMode);
    }
    const nextTransitionAt = parseFlexibleDate(countdown.dataset.nextTransitionAt);
    const guidance = countdown.closest("[data-student-urgency-transition-key]");
    const transitionKey = guidance ? guidance.dataset.studentUrgencyTransitionKey : "";
    if (nextTransitionAt && evaluatedNow.getTime() >= nextTransitionAt.getTime() && transitionKey && studentUrgencyTransitionRefreshKey !== transitionKey) {
      studentUrgencyTransitionRefreshKey = transitionKey;
      transitionRefreshStarted = true;
    }
  });
  if (transitionRefreshStarted) {
    refreshStudentLiveRecords().catch(() => {});
  }
  return transitionRefreshStarted;
}

function reverseDisplayStatus(status) {
  if (status === STATUS.pending) return "MENUNGGU_KELULUSAN";
  if (status === STATUS.approved) return "DILULUSKAN_WARDEN";
  if (status === STATUS.rejected) return "DITOLAK_WARDEN";
  if (status === STATUS.out) return "KELUAR";
  if (status === STATUS.returned) return "SELESAI";
  if (status === STATUS.studentCancelled) return "DIBATALKAN_PELAJAR";
  if (status === STATUS.adminClosed) return "DITUTUP_ADMIN";
  return status || "";
}

function canStudentCancelRequest(record) {
  const status = record && (record.rawStatus || reverseDisplayStatus(record.status));
  return status === "MENUNGGU_KELULUSAN" || status === "DILULUSKAN_WARDEN";
}

function canSubmitNormalOuting(date = new Date()) {
  const parts = getKualaLumpurDateTimeParts(date);
  const day = Number(parts.weekday);
  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  const isTuesdayOrWednesday = day === 2 || day === 3;
  const isAfterOpening = hour > 17 || (hour === 17 && minute >= 0);
  const isBeforeOrAtReturnLimit = hour < 22 || (hour === 22 && minute === 0);

  return isTuesdayOrWednesday && isAfterOpening && isBeforeOrAtReturnLimit;
}

function getKualaLumpurDateTimeParts(date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "Asia/Kuala_Lumpur"
  }).formatToParts(date);
  const result = {
    weekday: "0",
    hour: "0",
    minute: "0"
  };
  const weekdayMap = {
    Sun: "0",
    Mon: "1",
    Tue: "2",
    Wed: "3",
    Thu: "4",
    Fri: "5",
    Sat: "6"
  };

  parts.forEach((part) => {
    if (part.type === "weekday") {
      result.weekday = weekdayMap[part.value] || "0";
    }

    if (part.type === "hour") {
      result.hour = part.value;
    }

    if (part.type === "minute") {
      result.minute = part.value;
    }
  });

  return result;
}

function renderStudent() {
  if (!currentSession || currentSession.role !== "student") {
    return;
  }

  const student = currentSession.user;
  ensureStudentRefreshControls();
  els.loggedStudentName.textContent = student.name || student.nama || "-";
  els.loggedStudentMeta.textContent = `${student.className || student.kelas || "-"} | ${student.no_matrik || student.noMatrik || "-"}`;
  renderStudentProfilePhotoArea();
  els.ruleNotice.className = canSubmitNormalOuting() ? "notice ok" : "notice";
  els.ruleNotice.textContent = canSubmitNormalOuting()
    ? "Outing Biasa dibuka. Permohonan kecemasan juga boleh dihantar jika perlu."
    : "Outing Biasa hanya dibuka pada Selasa/Rabu selepas 5:00 petang. Permohonan kecemasan boleh dihantar bila-bila masa.";

  const studentRecords = outingRecords.filter(isRecordForCurrentStudent);
  debugStudentRecords(studentRecords);
  const currentRecord = selectStudentCurrentRecord(studentRecords);
  const rejectedRecord = !currentRecord && typeof latestRejectedRecordV254 === "function" ? latestRejectedRecordV254(studentRecords) : null;
  els.studentCurrentStatus.innerHTML = rejectedRecord
    ? rejectedNoticeHtmlV254(rejectedRecord)
    : renderStudentCurrentStatus(currentRecord);
  updateStudentRequestSectionVisibility(currentRecord);
  renderStudentAnnualHistory();
  bindStudentCancellationControls();
  bindStudentDepartureConfirmationControls();
  if (els.studentCurrentStatus) {
    els.studentCurrentStatus.querySelectorAll("[data-ride-plate]").forEach((button) => {
      button.addEventListener("click", () => submitRidePlateV254(button.dataset.ridePlate));
    });
  }
  bindStudentHistoryToggles();
  bindStudentReturnSelfieControls();
  updateStudentUrgencyDisplay(new Date());
  updateStudentSubmitState();
}

function selectStudentCurrentRecord(studentRecords) {
  const records = Array.isArray(studentRecords) ? studentRecords : [];
  const statusPriority = ["KELUAR", "DILULUSKAN_WARDEN", "MENUNGGU_KELULUSAN"];
  for (const priorityStatus of statusPriority) {
    const match = records.find((record) => (
      (record.rawStatus || reverseDisplayStatus(record.status)) === priorityStatus
    ));
    if (match) return match;
  }
  return records.find(isReturnSelfieEligible) || null;
}

// Penolakan dipaparkan selagi ia permohonan terbaharu pelajar; borang kekal terbuka untuk mohon semula.
function latestRejectedRecordV254(studentRecords) {
  const time = (record) => {
    const date = parseFlexibleDate(record.masa_mohon || record.requestedAt);
    return date ? date.getTime() : 0;
  };
  const latest = (Array.isArray(studentRecords) ? studentRecords : []).slice().sort((a, b) => time(b) - time(a))[0];
  return latest && (latest.rawStatus || reverseDisplayStatus(latest.status)) === "DITOLAK_WARDEN" ? latest : null;
}

function rejectedNoticeHtmlV254(record) {
  return `
    <article class="record-card rejected-notice" role="status">
      <h3>❌ Permohonan Ditolak</h3>
      <div class="record-meta">${escapeHtml(getRecordId(record))} | ${escapeHtml(requestTypeLabel(record.jenis_permohonan))}</div>
      <p class="rejected-reason"><strong>Sebab:</strong> ${escapeHtml(record.catatan || "Sila rujuk Warden bertugas.")}</p>
      <p>${escapeHtml(record.warden_approve_by || record.rejectedBy || "Warden/HEP")} · ${escapeHtml(formatDisplayDateTime(record.masa_approve || record.rejectedAt))}</p>
      <p>Baiki maklumat berkaitan, kemudian hantar permohonan baharu di bawah.</p>
    </article>`;
}

function renderStudentCurrentStatus(currentRecord) {
  return currentRecord
    ? studentStatusCard(currentRecord)
    : `<p class="student-current-empty">Tiada permohonan aktif.</p>`;
}

function renderStudentHistoryRecords(studentRecords) {
  const historyRecords = (Array.isArray(studentRecords) ? studentRecords : [])
    .filter(isStudentHistoryRecord)
    .slice()
    .sort((recordA, recordB) => studentHistorySortTimestamp(recordB) - studentHistorySortTimestamp(recordA));
  return historyRecords.length
    ? historyRecords.map(studentHistoryRow).join("")
    : `<p class="student-history-compact-empty">Belum ada rekod outing.</p>`;
}

function isActiveStudentRecord(record) {
  const status = record.rawStatus || reverseDisplayStatus(record.status);
  return status === "MENUNGGU_KELULUSAN" || status === "DILULUSKAN_WARDEN" || status === "KELUAR";
}

function buildCurrentHostelRosterAccessPayloadV240() {
  if (!currentSession) throw new Error("Akses staff diperlukan.");
  if (currentSession.role === "admin") {
    return Object.assign({ role: "admin" }, buildAdminCredentialPayloadV200());
  }
  if (currentSession.role === "warden" || currentSession.role === "guard") {
    return buildTodayRecordsAccessPayload();
  }
  throw new Error("Akses staff diperlukan.");
}

function renderPublicCurrentHostelSummaryV240(summary) {
  if (!els.publicCurrentHostelKpis || !els.publicCurrentHostelGroups) return;
  const data = summary || {};
  const cards = [
    ["Jumlah Pelajar Aktif", data.total_active_students],
    ["Sedang Keluar", data.total_out_now],
    ["Masih Di Asrama", data.total_in_hostel]
  ];
  els.publicCurrentHostelKpis.innerHTML = cards.map(([label, count]) => `
    <article class="current-hostel-kpi"><span>${escapeHtml(label)}</span><strong>${Number(count || 0)}</strong></article>
  `).join("");
  const groups = Array.isArray(data.hostel_groups) ? data.hostel_groups : [];
  els.publicCurrentHostelGroups.innerHTML = groups.length
    ? groups.map((group) => `<article class="current-hostel-group-count"><span>${escapeHtml(group.label || "Kumpulan Pelajar")}</span><strong>${Number(group.count || 0)}</strong></article>`).join("")
    : emptyState("Tiada data kumpulan penghuni semasa.");
}

function currentHostelRosterHtmlV240(roster) {
  const data = roster || {};
  const groups = Array.isArray(data.groups) ? data.groups : [];
  const groupHtml = groups.map((group) => {
    const students = Array.isArray(group.students) ? group.students : [];
    const names = students.length
      ? `<ul>${students.map((student) => `<li>${escapeHtml(student.nama || "Pelajar")}</li>`).join("")}</ul>`
      : '<p class="current-hostel-empty-group">Tiada penghuni dalam kumpulan ini.</p>';
    return `<details class="current-hostel-group-roster">
      <summary><span>${escapeHtml(group.label || "Kumpulan Pelajar")}</span><strong>${Number(group.count || 0)} orang</strong></summary>
      ${names}
    </details>`;
  }).join("");
  return `<p class="current-hostel-total">Jumlah: <strong>${Number(data.total || 0)} orang</strong></p>
    <div class="current-hostel-roster-groups">${groupHtml || emptyState("Tiada penghuni semasa.")}</div>`;
}

function renderStaffCurrentHostelRosterV240() {
  if (!currentSession || !["admin", "warden"].includes(currentSession.role)) return;
  const target = {
    admin: els.adminCurrentHostelRoster,
    warden: els.wardenCurrentHostelRoster
  }[currentSession.role];
  if (!target) return;
  target.innerHTML = staffCurrentHostelRosterV240
    ? currentHostelRosterHtmlV240(staffCurrentHostelRosterV240)
    : emptyState("Senarai penghuni semasa belum dimuatkan.");
}

function updateStudentRequestSectionVisibility(currentRecord) {
  const hasActiveRequest = Boolean(currentRecord && isActiveStudentRecord(currentRecord));
  if (els.studentRequestSection) {
    els.studentRequestSection.hidden = hasActiveRequest;
  }
  if (els.studentActiveRequestNotice) {
    els.studentActiveRequestNotice.hidden = !hasActiveRequest;
  }
}

function isStudentHistoryRecord(record) {
  const status = record.rawStatus || reverseDisplayStatus(record.status);
  return [
    "MENUNGGU_KELULUSAN",
    "DILULUSKAN_WARDEN",
    "KELUAR",
    "SELESAI",
    "DITOLAK_WARDEN",
    "DIBATALKAN_PELAJAR",
    "DITUTUP_ADMIN"
  ].includes(status);
}

function studentHistoryStatusLabel(record) {
  const status = record && (record.rawStatus || reverseDisplayStatus(record.status));
  return {
    MENUNGGU_KELULUSAN: "Menunggu kelulusan",
    DILULUSKAN_WARDEN: "Diluluskan",
    KELUAR: "Masih di luar",
    SELESAI: "Selesai",
    DITOLAK_WARDEN: "Ditolak",
    DIBATALKAN_PELAJAR: "Dibatalkan",
    DITUTUP_ADMIN: "Ditutup Admin"
  }[status] || "Status tidak diketahui";
}

function studentHistoryDateValue(record) {
  return record && (record.tarikh || record.masa_mohon || record.requestedAt || "");
}

function studentHistorySortTimestamp(record) {
  const date = parseFlexibleDate(studentHistoryDateValue(record));
  return date ? date.getTime() : 0;
}

function studentHistoryRow(record) {
  return `
    <article class="student-history-compact-row" role="listitem">
      <span class="student-history-date">${escapeHtml(formatDisplayDate(studentHistoryDateValue(record)))}</span>
      <span class="student-history-type">${escapeHtml(requestTypeLabel(record.jenis_permohonan))}</span>
      <span class="student-history-status">${escapeHtml(studentHistoryStatusLabel(record))}</span>
    </article>
  `;
}

function studentHistoryCard(record) {
  const statusInfo = studentStatusInfo(record);
  const isRejected = (record.rawStatus || reverseDisplayStatus(record.status)) === "DITOLAK_WARDEN";
  const inTime = record.masa_masuk || record.returnedAt
    ? `<span>Masuk: ${escapeHtml(formatDisplayDateTime(record.masa_masuk || record.returnedAt))}</span>`
    : "";
  const noteDetail = isRejected && record.catatan
    ? `<span>Catatan: ${escapeHtml(record.catatan)}</span>`
    : "";
  const cancellationReason = record.sebab_batal_pelajar
    ? `<span>Sebab: ${escapeHtml(record.sebab_batal_pelajar)}</span>`
    : "";
  const detailsId = `history-${String(getRecordId(record) || "record").replace(/[^a-z0-9_-]/gi, "-")}`;
  const vehicleDetail = record.butiran_kenderaan
    ? `<br><strong>Butiran Kenderaan:</strong> ${escapeHtml(record.butiran_kenderaan)}`
    : "";
  const emergencyDetail = emergencyDetailHtml(record);
  const actorDetail = actorDetailHtml(record);
  const selfieProof = returnSelfieProofHtml(record);

  return `
    <article class="history-card">
      <div class="history-summary">
        <div>
          <h4>${escapeHtml(getRecordId(record))}</h4>
          <p>${escapeHtml(requestTypeLabel(record.jenis_permohonan))} | ${escapeHtml(record.purpose || record.tujuan || "-")}</p>
        </div>
        <span class="badge ${statusInfo.badgeClass}">${escapeHtml(statusInfo.badge)}</span>
      </div>
      <div class="history-meta">
        <span>Lokasi: ${escapeHtml(record.location || record.lokasi || "-")}</span>
        <span>Mohon: ${escapeHtml(formatDisplayDateTime(record.masa_mohon || record.requestedAt))}</span>
        ${inTime}
        ${noteDetail}
        ${cancellationReason}
      </div>
      ${selfieProof}
      <button class="history-toggle" type="button" data-history-toggle="${detailsId}" aria-expanded="false">
        Lihat Butiran
      </button>
      <div class="history-details" id="${detailsId}" hidden>
        <div class="record-detail">
          <strong>Status Semasa:</strong> ${escapeHtml(statusInfo.message)}<br>
          <strong>Jenis Permohonan:</strong> ${escapeHtml(requestTypeLabel(record.jenis_permohonan))}<br>
          <strong>Tujuan:</strong> ${escapeHtml(record.purpose || record.tujuan || "-")}<br>
          <strong>Lokasi:</strong> ${escapeHtml(record.location || record.lokasi || "-")}<br>
          <strong>Kenderaan:</strong> ${escapeHtml(record.jenis_kenderaan || "-")}
          ${vehicleDetail}
          ${emergencyDetail}
          ${actorDetail}
          ${record.sebab_batal_pelajar ? `<br><strong>Sebab Batal:</strong> ${escapeHtml(record.sebab_batal_pelajar)}` : ""}
        </div>
        <div class="record-times">
          <span>Mohon: ${escapeHtml(formatDisplayDateTime(record.masa_mohon || record.requestedAt))}</span>
          <span>Lulus/Tolak: ${escapeHtml(formatDisplayDateTime(record.masa_approve || record.approvedAt || record.rejectedAt))}</span>
          <span>Keluar: ${escapeHtml(formatDisplayDateTime(record.masa_keluar || record.outAt))}</span>
          <span>Masuk: ${escapeHtml(formatDisplayDateTime(record.masa_masuk || record.returnedAt))}</span>
          ${record.masa_batal_pelajar ? `<span>Batal: ${escapeHtml(formatDisplayDateTime(record.masa_batal_pelajar))}</span>` : ""}
        </div>
      </div>
    </article>
  `;
}

function validateStudentCancellationReason(reason) {
  const trimmed = String(reason || "").trim();
  if (trimmed.length < 5) return { valid: false, reason: trimmed, message: "Sebab pembatalan mesti sekurang-kurangnya 5 aksara." };
  if (trimmed.length > 500) return { valid: false, reason: trimmed, message: "Sebab pembatalan tidak boleh melebihi 500 aksara." };
  return { valid: true, reason: trimmed, message: "" };
}

function updateStudentCancellationValidation(showMessage) {
  if (!els.studentCancelReason || !els.studentCancelConfirm || !els.studentCancelError) return false;
  const result = validateStudentCancellationReason(els.studentCancelReason.value);
  els.studentCancelConfirm.disabled = studentCancellationSubmitting || !result.valid;
  els.studentCancelReason.setAttribute("aria-invalid", String(!result.valid && Boolean(showMessage)));
  els.studentCancelError.textContent = showMessage && !result.valid ? result.message : "";
  els.studentCancelError.hidden = !els.studentCancelError.textContent;
  return result.valid;
}

function openStudentCancellationDialog(requestId, trigger) {
  if (!els.studentCancelModal || !els.studentCancelReason) return;
  const record = findRecordById(requestId);
  if (!record || !canStudentCancelRequest(record) || !isRecordForCurrentStudent(record)) {
    showWarning("Permohonan ini tidak lagi boleh dibatalkan.");
    return;
  }
  studentCancellationRequestId = requestId;
  studentCancellationTrigger = trigger || null;
  studentCancellationSubmitting = false;
  els.studentCancelReason.value = "";
  els.studentCancelModal.hidden = false;
  updateStudentCancellationValidation(false);
  window.setTimeout(() => els.studentCancelReason.focus(), 0);
}

function closeStudentCancellationDialog(options) {
  if (!els.studentCancelModal || studentCancellationSubmitting) return;
  const restoreFocus = !options || options.restoreFocus !== false;
  els.studentCancelModal.hidden = true;
  studentCancellationRequestId = "";
  if (restoreFocus && studentCancellationTrigger && document.contains(studentCancellationTrigger)) {
    studentCancellationTrigger.focus();
  }
  studentCancellationTrigger = null;
}

async function submitStudentCancellation(event) {
  event.preventDefault();
  if (studentCancellationSubmitting || !studentCancellationRequestId) return;
  const validation = validateStudentCancellationReason(els.studentCancelReason.value);
  if (!validation.valid) {
    updateStudentCancellationValidation(true);
    els.studentCancelReason.focus();
    return;
  }

  studentCancellationSubmitting = true;
  const requestId = studentCancellationRequestId;
  const loadingState = setOperationalActionLoading(els.studentCancelConfirm, "Membatalkan...");
  updateStudentCancellationValidation(false);
  try {
    if (isLiveMode) {
      const student = currentSession.user || {};
      await apiPost("cancelStudentRequest", {
        request_id: requestId,
        student_id: student.student_id || student.studentId || student.id || "",
        no_matrik: student.no_matrik || student.noMatrik || "",
        sebab_batal_pelajar: validation.reason
      });
      await loadTodayRecords();
    } else {
      updateLocalRecord(requestId, (record) => ({
        ...record,
        rawStatus: "DIBATALKAN_PELAJAR",
        status: STATUS.studentCancelled,
        sebab_batal_pelajar: validation.reason,
        masa_batal_pelajar: new Date(),
        dibatalkan_oleh: "PELAJAR"
      }));
    }
    studentCancellationSubmitting = false;
    clearOperationalActionLoading(loadingState);
    closeStudentCancellationDialog({ restoreFocus: false });
    render();
    showSuccess("Permohonan telah dibatalkan.", "Batal Permohonan");
  } catch (error) {
    studentCancellationSubmitting = false;
    clearOperationalActionLoading(loadingState);
    updateStudentCancellationValidation(false);
    if (isLiveMode) await loadTodayRecords().catch(() => {});
    showError(error.message || "Permohonan tidak dapat dibatalkan. Sila cuba lagi.", "Pembatalan Gagal");
  }
}

function bindStudentCancellationControls() {
  if (!els.studentCurrentStatus) return;
  els.studentCurrentStatus.querySelectorAll("[data-student-cancel]").forEach((button) => {
    button.addEventListener("click", () => openStudentCancellationDialog(button.dataset.studentCancel, button));
  });
  if (!els.studentCancelModal || els.studentCancelModal.dataset.bound === "1") return;
  els.studentCancelModal.dataset.bound = "1";
  els.studentCancelReason.addEventListener("input", () => updateStudentCancellationValidation(false));
  els.studentCancelReason.addEventListener("blur", () => updateStudentCancellationValidation(true));
  els.studentCancelForm.addEventListener("submit", submitStudentCancellation);
  els.studentCancelBack.addEventListener("click", () => closeStudentCancellationDialog());
  els.studentCancelModal.addEventListener("click", (event) => {
    if (event.target === els.studentCancelModal) closeStudentCancellationDialog();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !els.studentCancelModal.hidden) closeStudentCancellationDialog();
  });
}

function bindStudentHistoryToggles() {
  if (!els.studentRecordsList) {
    return;
  }

  els.studentRecordsList.querySelectorAll("[data-history-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const details = document.getElementById(button.dataset.historyToggle);
      if (!details) {
        console.warn("History details element not found.");
        return;
      }

      const willShow = details.hidden;
      details.hidden = !willShow;
      button.setAttribute("aria-expanded", String(willShow));
      button.textContent = willShow ? "Sembunyi Butiran" : "Lihat Butiran";
    });
  });
}

function openAdminStatisticsPageV200(eventOrOptions) {
  if (!currentSession || currentSession.role !== "admin" || !adminRuntimeCredential) {
    showError("Sesi Admin telah tamat. Sila log masuk semula.", "Akses Statistik");
    return;
  }

  const intentional = isIntentionalNavigationV200(eventOrOptions) || Boolean(eventOrOptions);
  els.accessScreen.classList.add("hidden");
  els.appWorkspace.classList.add("active");
  deactivatePublicMonitoringPanelV200();
  els.adminDashboard.classList.add("active");
  setAdminSectionV200("statistics");
  if (intentional) scheduleIntentionalScrollV200(els.adminStatisticsPanel);
  setupStatsFilters();
  loadStatistics();
}

function setupStatsFilters() {
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();
  const monthNames = [
    "Januari", "Februari", "Mac", "April", "Mei", "Jun",
    "Julai", "Ogos", "September", "Oktober", "November", "Disember"
  ];

  if (!els.statsMonthSelect.dataset.ready) {
    els.statsMonthSelect.innerHTML = monthNames
      .map((month, index) => `<option value="${index + 1}">${month}</option>`)
      .join("");
    els.statsMonthSelect.value = String(currentMonth);
    els.statsMonthSelect.dataset.ready = "true";
  }

  if (!els.statsYearSelect.dataset.ready) {
    const years = [];
    for (let year = currentYear - 2; year <= currentYear + 1; year += 1) {
      years.push(year);
    }
    els.statsYearSelect.innerHTML = years.map((year) => `<option value="${year}">${year}</option>`).join("");
    els.statsYearSelect.value = String(currentYear);
    els.statsYearSelect.dataset.ready = "true";
  }

  populateStatsClassFilter();
}

function populateStatsClassFilter() {
  const selectedValue = els.statsClassSelect.value;
  const classNames = Array.from(new Set(
    students.map((student) => student.kelas || student.className).filter(Boolean)
  )).sort();

  els.statsClassSelect.innerHTML = `<option value="">Semua Kelas</option>${classNames
    .map((kelas) => `<option value="${escapeHtml(kelas)}">${escapeHtml(kelas)}</option>`)
    .join("")}`;
  els.statsClassSelect.value = classNames.includes(selectedValue) ? selectedValue : "";
}

function setStatisticsYearOptions() {
  if (!els.statsYearSelect) {
    return;
  }

  const allowedYears = [2026, 2027, 2028, 2029, 2030];
  const selectedYear = Number(els.statsYearSelect.value);
  const malaysiaYear = Number(new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    timeZone: "Asia/Kuala_Lumpur"
  }).format(new Date()));
  const defaultYear = allowedYears.includes(malaysiaYear) ? malaysiaYear : 2026;
  const yearToUse = allowedYears.includes(selectedYear) ? selectedYear : defaultYear;

  els.statsYearSelect.innerHTML = allowedYears
    .map((year) => `<option value="${year}">${year}</option>`)
    .join("");
  els.statsYearSelect.value = String(yearToUse);
}

async function loadStatistics() {
  setStatisticsYearOptions();
  const params = {
    month: els.statsMonthSelect.value,
    year: els.statsYearSelect.value,
    kelas: els.statsClassSelect.value
  };

  try {
    const stats = isLiveMode
      ? await apiGetWithParams("getOutingStats", params)
      : buildMockOutingStats(params);
    renderStatistics(stats);
  } catch (error) {
    showError(error.message || "Statistik gagal dimuat.", "Statistik Gagal");
    renderStatistics(emptyStats(params));
  }

  const hasAdminAccess = Boolean(currentSession && currentSession.role === "admin" && adminRuntimeCredential);
  if (!hasAdminAccess) {
    renderAdminIndividualStatsV200(null);
    return;
  }

  if (els.statsLeaderboard) {
    els.statsLeaderboard.innerHTML = emptyState("Memuatkan statistik individu...");
  }
  try {
    const individualStats = await apiPost("getAdminIndividualStats", {
      ...buildAdminCredentialPayloadV200(),
      ...params
    });
    renderAdminIndividualStatsV200(individualStats);
  } catch (error) {
    els.statsLeaderboard.innerHTML = emptyState("Statistik individu tidak dapat dimuatkan. Sila cuba lagi.");
  }
}

function buildMockOutingStats(params) {
  const month = Number(params.month);
  const year = Number(params.year);
  const kelasFilter = normalizeValue(params.kelas);
  const records = outingRecords.filter((record) => {
    const date = parseFlexibleDate(record.masa_mohon || record.requestedAt);
    if (!date) return false;
    const isSameMonth = date.getMonth() + 1 === month && date.getFullYear() === year;
    const isSameClass = !kelasFilter || normalizeValue(record.kelas || record.className) === kelasFilter;
    return isSameMonth && isSameClass;
  });
  return computeStatsFromRecords(records, month, year);
}

function computeStatsFromRecords(records, month, year) {
  const totals = {
    total_requests: records.length,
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
  const studentMap = {};
  const classMap = {};
  const statusMap = {};
  const typeMap = {};

  records.forEach((record) => {
    const status = record.rawStatus || reverseDisplayStatus(record.status);
    const studentKey = getRecordStudentId(record) || getRecordNoMatrik(record) || getRecordName(record) || "UNKNOWN";
    const kelas = record.kelas || record.className || "Tidak Dinyatakan";
    const late = record.lewat === true || record.lewatText === "Ya";
    const requestType = record.jenis_permohonan;
    const completed = status === "SELESAI";

    if (status === "SELESAI") totals.total_completed += 1;
    if (status === "MENUNGGU_KELULUSAN") totals.total_pending += 1;
    if (status === "DILULUSKAN_WARDEN") totals.total_approved += 1;
    if (status === "KELUAR") totals.total_out += 1;
    if (status === "DITOLAK_WARDEN") totals.total_rejected += 1;
    if (requestType === REQUEST_TYPE.emergency) totals.total_emergency += 1;
    if (requestType === REQUEST_TYPE.normal) totals.total_normal += 1;
    if (late) totals.total_late += 1;
    statusMap[status] = (statusMap[status] || 0) + 1;
    typeMap[requestType] = (typeMap[requestType] || 0) + 1;

    studentMap[studentKey] = true;

    if (!classMap[kelas]) {
      classMap[kelas] = { kelas, total_requests: 0, completed: 0, emergency: 0, late: 0, studentKeys: {} };
    }
    classMap[kelas].total_requests += 1;
    if (completed) classMap[kelas].completed += 1;
    if (requestType === REQUEST_TYPE.emergency) classMap[kelas].emergency += 1;
    if (late) classMap[kelas].late += 1;
    classMap[kelas].studentKeys[studentKey] = true;
  });

  totals.total_students = Object.keys(studentMap).length;

  return {
    month,
    year,
    generated_at: new Date().toISOString(),
    totals,
    class_summary: Object.values(classMap).map((item) => ({
      kelas: item.kelas,
      total_requests: item.total_requests,
      completed: item.completed,
      emergency: item.emergency,
      late: item.late,
      total_students: Object.keys(item.studentKeys).length
    })),
    type_summary: Object.keys(typeMap).sort().map((typeCode) => ({
      type_code: typeCode,
      display_name: requestTypeLabel(typeCode),
      count: typeMap[typeCode]
    })),
    status_summary: Object.keys(statusMap).sort().map((status) => ({ status, count: statusMap[status] }))
  };
}

function emptyStats(params) {
  return {
    month: Number(params.month),
    year: Number(params.year),
    generated_at: "",
    totals: {
      total_requests: 0,
      total_completed: 0,
      total_pending: 0,
      total_approved: 0,
      total_out: 0,
      total_rejected: 0,
      total_emergency: 0,
      total_normal: 0,
      total_late: 0,
      total_students: 0
    },
    class_summary: [],
    type_summary: [],
    status_summary: []
  };
}

function renderStatistics(stats) {
  const totals = stats.totals || emptyStats(stats).totals;
  els.statsSummary.innerHTML = [
    ["Jumlah Permohonan", totals.total_requests],
    ["Selesai", totals.total_completed],
    ["Kecemasan", totals.total_emergency],
    ["Lewat", totals.total_late],
    ["Pelajar Terlibat", totals.total_students]
  ].map(([label, value], index) => `
    <article class="summary-card stats-card">
      <span>${escapeHtml(label)}</span>
      <strong data-rolling-number="${Number(value || 0)}" data-rolling-key="summary-${index}">${Number(value || 0)}</strong>
    </article>
  `).join("");
  animateRollingNumbers(els.statsSummary, "admin-statistics");

  els.statsClassSummary.innerHTML = stats.class_summary && stats.class_summary.length
    ? stats.class_summary.map(classSummaryCard).join("")
    : emptyState("Belum ada ringkasan kelas untuk bulan ini.");
  animateRollingNumbers(els.statsClassSummary, "admin-statistics-class");

  if (els.statsTypeSummary) {
    els.statsTypeSummary.innerHTML = stats.type_summary && stats.type_summary.length
      ? stats.type_summary.map((item) => `
        <span class="status-pill">${escapeHtml(item.display_name || requestTypeLabel(item.type_code))} <strong data-rolling-number="${Number(item.count || 0)}" data-rolling-key="type-${escapeHtml(item.type_code)}">${Number(item.count || 0)}</strong></span>
      `).join("")
      : emptyState("Belum ada ringkasan jenis outing untuk bulan ini.");
    animateRollingNumbers(els.statsTypeSummary, "admin-statistics-type");
  }

  const statusOrder = ["MENUNGGU_KELULUSAN", "DILULUSKAN_WARDEN", "DITOLAK_WARDEN", "DIBATALKAN_PELAJAR", "KELUAR", "SELESAI", "DITUTUP_ADMIN"];
  const statusMap = {};
  (stats.status_summary || []).forEach((item) => {
    statusMap[item.status] = item.count;
  });
  els.statsStatusSummary.innerHTML = statusOrder.map((status) => `
    <span class="status-pill ${badgeClass(mapLiveStatus(status))}">${escapeHtml(adminMonitoringStatusLabelV210(status))} <strong data-rolling-number="${Number(statusMap[status] || 0)}" data-rolling-key="${escapeHtml(status)}">${Number(statusMap[status] || 0)}</strong></span>
  `).join("");
  animateRollingNumbers(els.statsStatusSummary, "admin-statistics-status");
}

function renderAdminIndividualStatsV200(stats) {
  const hasAdminAccess = Boolean(currentSession && currentSession.role === "admin" && adminRuntimeCredential);
  if (els.statsPrivacyMessage) {
    els.statsPrivacyMessage.textContent = hasAdminAccess
      ? "Ringkasan agregat kekal tersedia; data individu ini hanya dipaparkan selepas pengesahan Admin."
      : "Ringkasan agregat tersedia kepada umum; statistik individu terhad kepada Admin yang dibenarkan.";
  }
  if (!els.statsLeaderboard) {
    return;
  }
  if (!hasAdminAccess) {
    els.statsLeaderboard.innerHTML = emptyState("Log masuk sebagai Admin untuk melihat statistik individu pelajar.");
    return;
  }

  const students = stats && Array.isArray(stats.students) ? stats.students : [];
  if (!students.length) {
    els.statsLeaderboard.innerHTML = emptyState("Tiada rekod SELESAI bagi bulan, tahun dan kelas yang dipilih.");
    return;
  }

  els.statsLeaderboard.innerHTML = `
    <div class="individual-stats-table-wrap">
      <table class="individual-stats-table">
        <thead>
          <tr><th>Pelajar</th><th>Kelas</th><th>Jumlah Outing</th><th>Jumlah Tempoh Outing</th></tr>
        </thead>
        <tbody>
          ${students.map((student) => `
            <tr>
              <td data-label="Pelajar">${escapeHtml(student.student_name || "-")}</td>
              <td data-label="Kelas">${escapeHtml(student.kelas || "-")}</td>
              <td data-label="Jumlah Outing">${Number(student.total_outings || 0)}</td>
              <td data-label="Jumlah Tempoh Outing">${escapeHtml(student.total_duration || "0 minit")}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function buildMockAdminIndividualStatsV200(params) {
  const month = Number(params.month);
  const year = Number(params.year);
  const kelasFilter = normalizeValue(params.kelas);
  const studentsMap = {};
  outingRecords.forEach((record) => {
    const status = record.rawStatus || reverseDisplayStatus(record.status);
    const date = parseFlexibleDate(record.tarikh || record.masa_mohon || record.requestedAt);
    const kelas = record.kelas || record.className || "Tidak Dinyatakan";
    if (status !== "SELESAI" || !date || date.getMonth() + 1 !== month || date.getFullYear() !== year) return;
    if (kelasFilter && normalizeValue(kelas) !== kelasFilter) return;
    const key = getRecordStudentId(record) || getRecordNoMatrik(record) || getRecordName(record);
    if (!key) return;
    if (!studentsMap[key]) {
      studentsMap[key] = {
        student_name: getRecordName(record) || "Tidak Dinyatakan",
        kelas,
        total_outings: 0,
        total_duration_minutes: 0
      };
    }
    studentsMap[key].total_outings += 1;
    const keluar = parseFlexibleDate(record.masa_keluar || record.outAt);
    const masuk = parseFlexibleDate(record.masa_masuk || record.returnedAt);
    if (keluar && masuk && masuk > keluar) {
      studentsMap[key].total_duration_minutes += Math.floor((masuk - keluar) / 60000);
    }
  });
  const students = Object.values(studentsMap)
    .map((student) => ({
      ...student,
      total_duration: formatOutingDurationClientV200(student.total_duration_minutes)
    }))
    .sort((left, right) => right.total_outings - left.total_outings || left.student_name.localeCompare(right.student_name));
  return { month, year, kelas: params.kelas || "", students };
}

function formatOutingDurationClientV200(totalMinutes) {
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

function isWardenEmergencyRequest(record) {
  return String(record && record.jenis_permohonan || "").trim().toUpperCase() === REQUEST_TYPE.emergency;
}

function getWardenDeparturePriority(record, now) {
  if (!record) return null;

  const timeText = String(record.earliest_departure_time || "").trim();
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(timeText)) return null;

  const rawDate = String(record.tarikh || record.requestDate || "").trim();
  let dateKey = /^\d{4}-\d{2}-\d{2}/.test(rawDate) ? rawDate.slice(0, 10) : "";
  if (!dateKey) {
    const parsedDate = parseFlexibleDate(rawDate);
    if (!parsedDate) return null;
    const parts = getKualaLumpurParts(parsedDate);
    dateKey = `${parts.year}-${parts.month}-${parts.day}`;
  }

  const target = parseFlexibleDate(`${dateKey} ${timeText}`);
  const evaluatedAt = parseFlexibleDate(now) || new Date();
  if (!target) return null;

  const targetParts = getKualaLumpurParts(target);
  if (`${targetParts.year}-${targetParts.month}-${targetParts.day}` !== dateKey) return null;

  const remainingMilliseconds = target.getTime() - evaluatedAt.getTime();
  if (remainingMilliseconds > 30 * 60 * 1000) return null;

  return {
    rank: 1,
    state: remainingMilliseconds <= 0 ? "reached" : "approaching",
    target,
    minutes_remaining: Math.max(0, Math.ceil(remainingMilliseconds / 60000))
  };
}

function getWardenRequestTimestamp(record) {
  const parsed = parseFlexibleDate(record && (record.masa_mohon || record.requestedAt));
  return parsed ? parsed.getTime() : null;
}

function getWardenPendingPriority(record, now) {
  if (isWardenEmergencyRequest(record)) {
    return { rank: 0, kind: "emergency", departure: null };
  }

  const departure = getWardenDeparturePriority(record, now);
  if (departure) {
    return { rank: 1, kind: departure.state, departure };
  }

  return { rank: 2, kind: "ordinary", departure: null };
}

function sortWardenPendingRequests(records, now) {
  return (records || [])
    .map((record, index) => ({
      record,
      index,
      priority: getWardenPendingPriority(record, now),
      requestedAt: getWardenRequestTimestamp(record)
    }))
    .sort((left, right) => {
      if (left.priority.rank !== right.priority.rank) {
        return left.priority.rank - right.priority.rank;
      }
      const leftHasTime = Number.isFinite(left.requestedAt);
      const rightHasTime = Number.isFinite(right.requestedAt);
      if (leftHasTime && rightHasTime && left.requestedAt !== right.requestedAt) {
        return left.requestedAt - right.requestedAt;
      }
      if (leftHasTime !== rightHasTime) {
        return leftHasTime ? -1 : 1;
      }
      return left.index - right.index;
    })
    .map((item) => item.record);
}

function formatWardenDepartureDuration(minutes) {
  const safeMinutes = Math.max(0, Math.ceil(Number(minutes) || 0));
  if (safeMinutes < 1) return "Kurang 1 minit";
  return `${safeMinutes} minit`;
}

function wardenPriorityPresentation(record, now) {
  const priority = getWardenPendingPriority(record, now);
  if (priority.rank === 0) {
    const requestedAt = getWardenRequestTimestamp(record);
    const requestedFact = Number.isFinite(requestedAt)
      ? `<div><span>Dimohon</span><strong>${escapeHtml(formatDisplayTime(new Date(requestedAt)))}</strong></div>`
      : "";
    return `
      <section class="warden-priority-cue warden-priority-cue-emergency" aria-label="Keutamaan permohonan kecemasan">
        <div class="warden-priority-heading"><strong>Kecemasan</strong><span>Perlu perhatian segera</span></div>
        <p>Sila semak maklumat dan ambil tindakan mengikut prosedur.</p>
        ${requestedFact ? `<div class="warden-priority-facts">${requestedFact}</div>` : ""}
      </section>
    `;
  }

  if (priority.rank === 1 && priority.departure) {
    const departure = priority.departure;
    const remainingLabel = departure.state === "reached"
      ? "Masa keluar telah tiba"
      : `Baki: ${formatWardenDepartureDuration(departure.minutes_remaining)}`;
    return `
      <section class="warden-priority-cue warden-priority-cue-departure" aria-label="Keutamaan masa keluar">
        <div class="warden-priority-heading"><strong>${departure.state === "reached" ? "Masa keluar telah tiba" : "Masa keluar hampir tiba"}</strong><span>Keutamaan makluman</span></div>
        <div class="warden-priority-facts">
          <div><span>Dibenarkan keluar</span><strong>${escapeHtml(formatDisplayTime(departure.target))}</strong></div>
          <div><span>Status masa</span><strong>${escapeHtml(remainingLabel)}</strong></div>
        </div>
      </section>
    `;
  }

  return "";
}

function classSummaryCard(item, index) {
  return `
    <article class="class-summary-card">
      <strong>${escapeHtml(item.kelas || "-")}</strong>
      <span>Jumlah: <span data-rolling-number="${Number(item.total_requests || 0)}" data-rolling-key="${index}-total">${Number(item.total_requests || 0)}</span></span>
      <span>Selesai: <span data-rolling-number="${Number(item.completed || 0)}" data-rolling-key="${index}-completed">${Number(item.completed || 0)}</span></span>
      <span>Kecemasan: <span data-rolling-number="${Number(item.emergency || 0)}" data-rolling-key="${index}-emergency">${Number(item.emergency || 0)}</span></span>
      <span>Lewat: <span data-rolling-number="${Number(item.late || 0)}" data-rolling-key="${index}-late">${Number(item.late || 0)}</span></span>
      <span>Pelajar: <span data-rolling-number="${Number(item.total_students || 0)}" data-rolling-key="${index}-students">${Number(item.total_students || 0)}</span></span>
    </article>
  `;
}

function isWardenApprovedOperationalRecord(record) {
  if (!record) return false;
  const lifecycle = String(record.rawStatus || record.status || "").trim().toUpperCase();
  return record.status === STATUS.approved || lifecycle === "DILULUSKAN_WARDEN";
}

function renderWarden() {
  const now = new Date();
  const pendingRecords = sortWardenPendingRequests(
    outingRecords.filter((record) => record.status === STATUS.pending),
    now
  );
  const approvedRecords = outingRecords.filter(isWardenApprovedOperationalRecord);
  const urgentReturnRecords = outingRecords.filter((record) => (
    record.status === STATUS.out && record.guardian_contact_available === true
  ));
  const approvedAndUrgentRecords = approvedRecords.concat(urgentReturnRecords);
  const departureConfirmationRecords = approvedRecords.filter((record) => (
    isNoGuardDepartureEnabledForRecord(record) && record.departure_confirmation_pending === true
  ));

  renderWardenSemesterChecklist(outingRecords);
  globalThis.renderStaffCurrentHostelRosterV240?.();

  els.wardenList.innerHTML = pendingRecords.length
    ? pendingRecords.map((record) => recordCard(record, "warden")).join("")
    : emptyState("Tiada permohonan menunggu kelulusan.");

  els.wardenApprovedList.innerHTML = approvedAndUrgentRecords.length
    ? approvedAndUrgentRecords.map((record) => recordCard(record, "warden-readonly")).join("")
    : emptyState("Tiada permohonan diluluskan atau kes pulang berisiko tinggi.");

  els.wardenDepartureConfirmationList.innerHTML = departureConfirmationRecords.length
    ? departureConfirmationRecords.map(wardenDepartureConfirmationCard).join("")
    : emptyState("Tiada permohonan menunggu pengesahan keluar Warden.");

  els.wardenList.querySelectorAll("[data-approve]").forEach((button) => {
    button.addEventListener("click", () => updateStatus(button.dataset.approve, STATUS.approved, button));
  });

  els.wardenList.querySelectorAll("[data-reject]").forEach((button) => {
    button.addEventListener("click", () => updateStatus(button.dataset.reject, STATUS.rejected, button));
  });
  els.wardenDepartureConfirmationList.querySelectorAll("[data-warden-remote-checkout]").forEach((button) => {
    button.addEventListener("click", () => confirmWardenRemoteCheckout(button.dataset.wardenRemoteCheckout, button));
  });
  [els.wardenList, els.wardenApprovedList].forEach((list) => {
    list.querySelectorAll("[data-guardian-contact]").forEach((button) => {
      button.addEventListener("click", () => fetchGuardianContact(button.dataset.guardianContact, button));
    });
  });
}

function guardianContactShortcutHtml(record, mode) {
  const wardenView = mode === "warden" || mode === "warden-readonly";
  if (!wardenView || record.guardian_contact_available !== true) return "";
  return `
    <div class="guardian-contact-shortcut">
      <button class="secondary-action guardian-contact-button" type="button" data-guardian-contact="${escapeHtml(getRecordId(record))}">📞 Hubungi Penjaga</button>
      <div class="guardian-contact-panel" data-guardian-contact-panel="${escapeHtml(getRecordId(record))}" hidden></div>
    </div>
  `;
}

function guardianContactPanelHtml(contact) {
  if (!contact || contact.available !== true || !contact.call_uri) {
    return `<p class="guardian-contact-unavailable">Maklumat penjaga tidak tersedia.</p>`;
  }
  return `
    <dl class="guardian-contact-details">
      <div><dt>Nama Penjaga</dt><dd>${escapeHtml(contact.guardian_name || "Tidak direkodkan")}</dd></div>
      <div><dt>Hubungan</dt><dd>${escapeHtml(contact.guardian_relation || "Tidak direkodkan")}</dd></div>
      <div><dt>No. Telefon</dt><dd>${escapeHtml(guardianPhoneTextV252(contact.guardian_phone) || "-")}</dd></div>
    </dl>
    <a class="action-button guardian-call-link" href="${escapeHtml(contact.call_uri)}">📞 Telefon Sekarang</a>
  `;
}

function wardenOperationalUrgencyHtml(record, mode) {
  if (mode !== "warden" && mode !== "warden-readonly") return "";
  const urgency = record && record.operational_urgency;
  if (!urgency || typeof urgency !== "object" || Array.isArray(urgency)) return "";
  const state = String(urgency.state || "").trim().toUpperCase();
  const labels = {
    NORMAL: "Normal",
    DUE_SOON: "Hampir Waktu Pulang",
    LATE: "Lewat",
    CRITICAL: "Kritikal",
    ACTION_REQUIRED: "Tindakan Segera"
  };
  if (urgency.applicable === false || urgency.timing_valid === false || !labels[state]) return "";
  return `<div class="warden-urgency warden-urgency-${state.toLowerCase().replace(/_/g, "-")}" role="status"><span>Keutamaan Pulang</span><strong>${escapeHtml(labels[state])}</strong></div>`;
}

async function fetchGuardianContact(requestId, button) {
  if (!currentSession || currentSession.role !== "warden" || guardianContactRequestLocks[requestId]) return;
  const panel = button && button.parentElement
    ? button.parentElement.querySelector("[data-guardian-contact-panel]")
    : null;
  guardianContactRequestLocks[requestId] = true;
  const loadingState = setOperationalActionLoading(button, "Mendapatkan...");
  try {
    const contact = await apiPost("getGuardianContact", {
      request_id: requestId,
      nama_warden: currentSession.user.nama_warden || currentSession.user.name || "",
      pin: currentSession.user.pin || ""
    });
    if (panel) {
      panel.innerHTML = guardianContactPanelHtml(contact);
      panel.hidden = false;
    }
  } catch (error) {
    if (panel) {
      panel.innerHTML = `<p class="guardian-contact-unavailable">${escapeHtml(error.message || "Maklumat penjaga tidak tersedia.")}</p>`;
      panel.hidden = false;
    }
    showWarning(error.message || "Maklumat penjaga tidak tersedia.");
  } finally {
    clearOperationalActionLoading(loadingState);
    delete guardianContactRequestLocks[requestId];
  }
}

function wardenDepartureConfirmationCard(record) {
  return `
    <article class="record-card" ${recordDataAttributes(record)}>
      <div class="record-top">
        <div class="record-person">
          ${profilePhotoMarkup(record.student_id || record.studentId, record.studentName || record.nama, "profile-photo-thumbnail", [record.className || record.kelas, record.student_id || record.studentId].filter(Boolean).join(" · "))}
          <div><h3>${escapeHtml(record.studentName || record.nama || "-")}</h3><div class="record-meta">${escapeHtml(record.no_matrik || "-")} | ${escapeHtml(record.className || record.kelas || "-")}</div></div>
        </div>
        <span class="badge badge-approved">Diluluskan</span>
      </div>
      <div class="record-detail">
        <strong>Jenis Permohonan:</strong> ${escapeHtml(requestTypeLabel(record.jenis_permohonan))}<br>
        <strong>Tujuan:</strong> ${escapeHtml(record.purpose || record.tujuan || "-")}<br>
        <strong>Lokasi:</strong> ${escapeHtml(record.location || record.lokasi || "-")}<br>
        <strong>Dimohon:</strong> ${escapeHtml(formatDisplayDateTime(record.departure_confirmation_requested_at))}<br>
        <strong>Dijangka Pulang:</strong> ${escapeHtml(expectedReturnDisplay(record))}
      </div>
      <div class="warden-remote-cue"><strong>Operasi No-Guard</strong><span>Pengesahan keluar jarak jauh oleh Warden.</span></div>
      <div class="record-actions"><button class="action-button out-button" type="button" data-warden-remote-checkout="${escapeHtml(getRecordId(record))}">Sahkan Keluar</button></div>
    </article>
  `;
}

async function confirmWardenRemoteCheckout(requestId, button) {
  if (!currentSession || currentSession.role !== "warden" || departureConfirmationActionLocks[requestId]) return;
  const record = findRecordById(requestId);
  if (!record || !isNoGuardDepartureEnabledForRecord(record) || record.status !== STATUS.approved || !record.departure_confirmation_pending) {
    showWarning("Rekod ini sudah tidak menunggu pengesahan keluar Warden.");
    return;
  }
  departureConfirmationActionLocks[requestId] = "warden";
  const loadingState = setOperationalActionLoading(button, "Mengesahkan keluar...");
  try {
    if (isLiveMode) {
      await apiPost("confirmWardenRemoteCheckout", {
        request_id: requestId,
        nama_warden: currentSession.user.nama_warden || currentSession.user.name || "",
        pin: currentSession.user.pin || ""
      });
      await loadTodayRecords();
    } else {
      const checkoutAt = new Date();
      updateLocalRecord(requestId, (current) => ({
        ...current,
        status: STATUS.out,
        rawStatus: "KELUAR",
        outAt: checkoutAt,
        masa_keluar: checkoutAt,
        departure_confirmation_pending: false
      }));
    }
    showSuccess("Pelajar telah disahkan keluar oleh Warden.", "Sahkan Keluar");
  } catch (error) {
    showError(error.message || "Pengesahan keluar gagal.", "Tindakan Gagal");
  } finally {
    clearOperationalActionLoading(loadingState);
    delete departureConfirmationActionLocks[requestId];
  }
}

function isReturnSelfieSubmitted(record) {
  return String(record && record.selfie_status || "").trim().toUpperCase() === RETURN_SELFIE_STATUS.submitted ||
    Boolean(record && (record.selfie_file_id || record.masa_selfie));
}

function isReturnSelfieNotRequired(record) {
  return String(record && record.selfie_status || "").trim().toUpperCase() === RETURN_SELFIE_STATUS.notRequired;
}

function isReturnSelfieEligible(record) {
  const rawStatus = record && (record.rawStatus || reverseDisplayStatus(record.status));
  return Boolean(
    currentSession &&
    currentSession.role === "student" &&
    record &&
    isRecordForCurrentStudent(record) &&
    rawStatus === "SELESAI" &&
    (record.masa_masuk || record.returnedAt) &&
    !isReturnSelfieNotRequired(record) &&
    !isReturnSelfieSubmitted(record)
  );
}

function returnSelfieProofHtml(record) {
  if (!record || (record.rawStatus || reverseDisplayStatus(record.status)) !== "SELESAI" || !(record.masa_masuk || record.returnedAt)) {
    return "";
  }
  if (isReturnSelfieSubmitted(record)) {
    const submittedTime = record.masa_selfie
      ? `<span>Masa Bukti: ${escapeHtml(formatDisplayDateTime(record.masa_selfie))}</span>`
      : "";
    return `
      <section class="return-selfie-proof return-selfie-proof-complete" aria-label="Status bukti selfie">
        <span class="badge badge-selfie-submitted">Bukti Selfie Dihantar</span>
        ${submittedTime}
        <strong>Bukti selfie telah dihantar</strong>
      </section>
    `;
  }
  if (isReturnSelfieNotRequired(record)) {
    return `
      <section class="return-selfie-proof return-selfie-proof-complete" aria-label="Status bukti selfie">
        <span class="badge badge-selfie-submitted">Bukti Selfie Tidak Diperlukan</span>
        <strong>Jenis outing ini tidak memerlukan bukti selfie pulang.</strong>
      </section>
    `;
  }
  if (!isReturnSelfieEligible(record)) {
    return "";
  }

  const recordId = getRecordId(record);
  const controlId = `return-selfie-${String(recordId || "record").replace(/[^a-z0-9_-]/gi, "-")}`;
  return `
    <section class="return-selfie-proof" data-return-selfie="${escapeHtml(recordId)}" aria-labelledby="${controlId}-title">
      <span class="badge badge-selfie-pending">Bukti Selfie Belum Dihantar</span>
      <p id="${controlId}-title">Guard telah mengesahkan anda masuk. Sila ambil selfie selepas tiba di asrama.</p>
      <label class="primary-action return-selfie-picker" for="${controlId}">
        Ambil Selfie &amp; Lapor Pulang
      </label>
      <input id="${controlId}" class="return-selfie-input" type="file" accept="image/*" capture="user"
             data-selfie-input="${escapeHtml(recordId)}" aria-label="Ambil selfie bukti pulang">
      <div class="return-selfie-preview-wrap" data-selfie-preview-wrap hidden>
        <img class="return-selfie-preview" data-selfie-preview alt="Preview selfie bukti pulang">
        <div class="return-selfie-actions">
          <button class="secondary-action" type="button" data-selfie-retake="${escapeHtml(recordId)}">Ambil Semula</button>
          <button class="primary-action" type="button" data-selfie-submit="${escapeHtml(recordId)}">Hantar Bukti</button>
        </div>
      </div>
      <p class="form-message return-selfie-message" data-selfie-message aria-live="polite"></p>
    </section>
  `;
}

function getStudentReturnSelfieRoots() {
  return [els.studentCurrentStatus, els.studentRecordsList].filter(Boolean);
}

function findStudentReturnSelfiePanel(requestId) {
  const selector = `[data-return-selfie="${cssEscapeValue(requestId)}"]`;
  for (const root of getStudentReturnSelfieRoots()) {
    const panel = root.querySelector(selector);
    if (panel) return panel;
  }
  return null;
}

function bindStudentReturnSelfieControls() {
  getStudentReturnSelfieRoots().forEach((root) => {
    root.querySelectorAll("[data-return-selfie]").forEach((panel) => {
      const requestId = panel.dataset.returnSelfie;
      const draft = returnSelfieDrafts.get(requestId);
      if (!draft || !draft.previewUrl) {
        return;
      }
      const preview = panel.querySelector("[data-selfie-preview]");
      const previewWrap = panel.querySelector("[data-selfie-preview-wrap]");
      const message = panel.querySelector("[data-selfie-message]");
      if (preview) preview.src = draft.previewUrl;
      if (previewWrap) previewWrap.hidden = false;
      if (message) message.textContent = "Semak gambar sebelum menghantar.";
    });
    root.querySelectorAll("[data-selfie-input]").forEach((input) => {
      input.addEventListener("change", () => previewReturnSelfie(input));
    });
    root.querySelectorAll("[data-selfie-retake]").forEach((button) => {
      button.addEventListener("click", () => resetReturnSelfieDraft(button.dataset.selfieRetake));
    });
    root.querySelectorAll("[data-selfie-submit]").forEach((button) => {
      button.addEventListener("click", () => submitReturnSelfieFromCard(button.dataset.selfieSubmit));
    });
  });
}

function previewReturnSelfie(input) {
  const requestId = input.dataset.selfieInput;
  const panel = input.closest("[data-return-selfie]");
  const file = input.files && input.files[0];
  const message = panel && panel.querySelector("[data-selfie-message]");
  if (!file) {
    return;
  }
  if (!String(file.type || "").startsWith("image/") || file.size > 20 * 1024 * 1024) {
    input.value = "";
    if (message) message.textContent = "Sila pilih gambar yang sah dan tidak melebihi 20 MB.";
    return;
  }

  const previousDraft = returnSelfieDrafts.get(requestId);
  if (previousDraft && previousDraft.previewUrl) {
    URL.revokeObjectURL(previousDraft.previewUrl);
  }
  const previewUrl = URL.createObjectURL(file);
  returnSelfieDrafts.set(requestId, { file, previewUrl });
  const preview = panel.querySelector("[data-selfie-preview]");
  const previewWrap = panel.querySelector("[data-selfie-preview-wrap]");
  preview.src = previewUrl;
  previewWrap.hidden = false;
  if (message) message.textContent = "Semak gambar sebelum menghantar.";
}

function resetReturnSelfieDraft(requestId) {
  const panel = findStudentReturnSelfiePanel(requestId);
  if (!panel) {
    return;
  }
  const draft = returnSelfieDrafts.get(requestId);
  if (draft && draft.previewUrl) {
    URL.revokeObjectURL(draft.previewUrl);
  }
  returnSelfieDrafts.delete(requestId);
  const input = panel.querySelector("[data-selfie-input]");
  const preview = panel.querySelector("[data-selfie-preview]");
  const previewWrap = panel.querySelector("[data-selfie-preview-wrap]");
  if (input) input.value = "";
  if (preview) preview.removeAttribute("src");
  if (previewWrap) previewWrap.hidden = true;
  if (input) input.click();
}

function cssEscapeValue(value) {
  if (window.CSS && typeof window.CSS.escape === "function") {
    return window.CSS.escape(String(value || ""));
  }
  return String(value || "").replace(/["\\]/g, "\\$&");
}

async function submitReturnSelfieFromCard(requestId) {
  const record = findRecordById(requestId);
  const draft = returnSelfieDrafts.get(requestId);
  const panel = findStudentReturnSelfiePanel(requestId);
  const message = panel && panel.querySelector("[data-selfie-message]");
  const buttons = panel ? panel.querySelectorAll("button, input, .return-selfie-picker") : [];
  if (!record || !isReturnSelfieEligible(record)) {
    if (message) message.textContent = "Rekod ini tidak lagi layak untuk penghantaran bukti.";
    return;
  }
  if (!draft || !draft.file) {
    if (message) message.textContent = "Ambil atau pilih selfie terlebih dahulu.";
    return;
  }

  buttons.forEach((control) => {
    if ("disabled" in control) control.disabled = true;
    control.classList.add("is-disabled");
  });
  if (message) message.textContent = "Memampatkan dan menghantar gambar...";

  try {
    const compressed = await compressReturnSelfie(draft.file);
    let result;
    if (isLiveMode) {
      result = await apiPost("submitReturnSelfie", {
        request_id: requestId,
        student_id: getCurrentStudentId(),
        no_matrik: getCurrentStudentNoMatrik(),
        image_base64: compressed.base64,
        mime_type: compressed.mimeType
      });
    } else {
      result = {
        request_id: requestId,
        selfie_status: RETURN_SELFIE_STATUS.submitted,
        masa_selfie: new Date().toISOString()
      };
    }
    outingRecords = outingRecords.map((item) => getRecordId(item) === requestId
      ? { ...item, selfie_status: result.selfie_status, masa_selfie: result.masa_selfie }
      : item);
    if (draft.previewUrl) URL.revokeObjectURL(draft.previewUrl);
    returnSelfieDrafts.delete(requestId);
    renderStudent();
    showSuccess("Bukti selfie telah dihantar.", "Bukti Pulang");
  } catch (error) {
    if (message) message.textContent = error.message || "Bukti gagal dihantar. Sila cuba lagi.";
    buttons.forEach((control) => {
      if ("disabled" in control) control.disabled = false;
      control.classList.remove("is-disabled");
    });
    showError(error.message || "Bukti gagal dihantar. Sila cuba lagi.", "Penghantaran Gagal");
  }
}

async function compressReturnSelfie(file) {
  const bitmap = await loadReturnSelfieBitmap(file);
  const longestSide = Math.max(bitmap.width, bitmap.height);
  const scale = Math.min(1, 1280 / longestSide);
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { alpha: false });
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  context.drawImage(bitmap, 0, 0, width, height);
  if (typeof bitmap.close === "function") bitmap.close();

  let blob = await canvasToJpegBlob(canvas, 0.8);
  if (blob.size > 1024 * 1024) {
    blob = await canvasToJpegBlob(canvas, 0.75);
  }
  if (!blob.size || blob.size > 1500 * 1024) {
    throw new Error("Gambar masih terlalu besar selepas dimampatkan. Sila ambil semula.");
  }
  return {
    base64: await blobToBase64(blob),
    mimeType: "image/jpeg"
  };
}

async function loadReturnSelfieBitmap(file) {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch (error) {
      // Fall back to an Image element on browsers without this option.
    }
  }
  return new Promise((resolve, reject) => {
    const image = new Image();
    const url = URL.createObjectURL(file);
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Gambar tidak dapat dibaca. Sila ambil semula."));
    };
    image.src = url;
  });
}

function canvasToJpegBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Gambar tidak dapat dimampatkan."));
    }, "image/jpeg", quality);
  });
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || "").split(",")[1] || "");
    reader.onerror = () => reject(new Error("Gambar tidak dapat diproses."));
    reader.readAsDataURL(blob);
  });
}

function ensureWardenSemesterChecklist() {
  if (!els.wardenList || els.wardenSemesterChecklist) {
    return;
  }

  const panel = document.createElement("section");
  panel.className = "semester-checklist-panel";
  panel.innerHTML = `
    <div class="semester-checklist-heading">
      <h3>Cuti Semester</h3>
      <span id="wardenSemesterCount">Cuti Semester: 0 permohonan menunggu</span>
    </div>
    <div class="semester-checklist-list" id="wardenSemesterList"></div>
  `;

  const sectionAnchor = els.wardenApprovedList || els.wardenList;
  sectionAnchor.parentNode.insertBefore(panel, sectionAnchor.nextSibling);
  els.wardenSemesterChecklist = panel;
  els.wardenSemesterCount = panel.querySelector("#wardenSemesterCount");
  els.wardenSemesterList = panel.querySelector("#wardenSemesterList");
}

function renderWardenSemesterChecklist(pendingRecords) {
  ensureWardenSemesterChecklist();

  if (!els.wardenSemesterList || !els.wardenSemesterCount) {
    return;
  }

  const semesterRecords = (pendingRecords || []).filter((record) => record.jenis_permohonan === REQUEST_TYPE.semester);
  els.wardenSemesterCount.textContent = `Cuti Semester: ${semesterRecords.length} permohonan menunggu`;

  els.wardenSemesterList.innerHTML = semesterRecords.length
    ? semesterRecords.map(semesterChecklistItem).join("")
    : `<div class="empty-state semester-checklist-empty">Tiada permohonan Cuti Semester menunggu kelulusan.</div>`;

  els.wardenSemesterList.querySelectorAll("[data-semester-jump]").forEach((button) => {
    button.addEventListener("click", () => scrollToRecordCard(button.dataset.semesterJump));
  });
}

function semesterChecklistItem(record) {
  const recordId = getRecordId(record);
  const returnDate = formatDisplayDateV160(record.tarikh_balik || record.returnDate);
  const statusText = record.status || "-";

  return `
    <button class="semester-checklist-item" type="button" data-semester-jump="${escapeHtml(recordId)}">
      <span class="semester-checkmark" aria-hidden="true"></span>
      <span class="semester-checklist-main">
        <strong>${escapeHtml(record.studentName || record.nama || "-")}</strong>
        <small>${escapeHtml(record.className || record.kelas || "-")}</small>
      </span>
      <span class="semester-checklist-meta">
        <span>${escapeHtml(returnDate)}</span>
        <small>${escapeHtml(statusText)}</small>
      </span>
    </button>
  `;
}

function scrollToRecordCard(recordId) {
  const card = document.querySelector(`#${recordDomId(recordId)}`);
  if (!card) {
    return;
  }

  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.add("record-card-focus");
  window.setTimeout(() => card.classList.remove("record-card-focus"), 1400);
}

function uniqueRecordsByRequestId(records) {
  const seenRecordIds = new Set();
  return records.filter((record) => {
    const recordId = getRecordId(record);
    if (!recordId) {
      return true;
    }

    const key = String(recordId);
    if (seenRecordIds.has(key)) {
      return false;
    }

    seenRecordIds.add(key);
    return true;
  });
}

// Kenderaan yang Warden benarkan masuk pada tarikh keluar hari ini. Belum keluar dahulu, ikut masa.
function guardVehicleRecordsV253(records, now) {
  const today = toMalaysiaDateKeyV251(now || new Date());
  return uniqueRecordsByRequestId(records.filter((record) => (
    (record.status === STATUS.approved || record.status === STATUS.out)
    && String(record.kenderaan_masuk || "").trim().toLowerCase() === "ya"
    && String(record.permintaan_status || "").trim().toUpperCase() === "DIBENARKAN"
    && toMalaysiaDateKeyV251(record.tarikh) === today
  ))).sort((a, b) => (
    Number(a.status === STATUS.out) - Number(b.status === STATUS.out)
    || (normalizeTimeOnlyValue(a.masa_keluar_dirancang) || "99:99").localeCompare(normalizeTimeOnlyValue(b.masa_keluar_dirancang) || "99:99")
  ));
}

function guardVehicleRowHtmlV253(record) {
  const hasLeft = record.status === STATUS.out;
  const planned = normalizeTimeOnlyValue(record.masa_keluar_dirancang);
  return `
    <article class="guard-vehicle${hasLeft ? " guard-vehicle-left" : ""}">
      <strong class="guard-vehicle-plate">${escapeHtml(record.butiran_kenderaan || "Tiada no. plat")}</strong>
      <span class="guard-vehicle-student">${escapeHtml(record.studentName || record.nama || "-")} (${escapeHtml(record.className || record.kelas || "-")})</span>
      <span>${escapeHtml(formatDisplayDate(record.tarikh))}${planned ? ` · Dirancang keluar ${escapeHtml(formatExpectedReturnTime(planned))}` : ""}</span>
      <span>${escapeHtml(record.permintaan_khas || "")}</span>
      <span class="guard-vehicle-state">${hasLeft ? "Pelajar telah keluar" : "✅ Dibenarkan masuk"}</span>
    </article>`;
}

function renderGuardVehiclesV253() {
  if (!els.guardVehiclesList) return;
  const all = guardVehicleRecordsV253(outingRecords);
  const shown = filterGuardRecordsBySearchV18(all);
  if (els.guardVehiclesCount) els.guardVehiclesCount.textContent = String(all.length);
  els.guardVehiclesList.innerHTML = shown.length
    ? shown.map(guardVehicleRowHtmlV253).join("")
    : `<p class="guard-vehicles-empty">${all.length ? "Tiada kenderaan dibenarkan yang sepadan dengan carian." : "Tiada kenderaan dibenarkan masuk hari ini."}</p>`;
}

function renderGuard() {
  ensureGuardRefreshControls();
  if (typeof renderGuardVehiclesV253 === "function") renderGuardVehiclesV253();
  const approvedRecords = filterGuardRecordsBySearchV18(uniqueRecordsByRequestId(
    outingRecords.filter((record) => record.status === STATUS.approved)
  ));
  const outRecords = filterGuardRecordsBySearchV18(uniqueRecordsByRequestId(outingRecords.filter((record) => (
    record.status === STATUS.out && !isOvernightNotReturnedV15(record)
  ))));

  els.guardApprovedList.innerHTML = approvedRecords.length
    ? approvedRecords.map((record) => recordCard(record, "guard-out")).join("")
    : emptyState(guardOperationalEmptyMessageV18("Tiada pelajar yang telah diluluskan untuk keluar."));

  els.guardOutList.innerHTML = outRecords.length
    ? outRecords.map((record) => recordCard(record, "guard-in")).join("")
    : emptyState(guardOperationalEmptyMessageV18("Tiada pelajar sedang keluar."));

  els.guardApprovedList.querySelectorAll("[data-out]").forEach((button) => {
    button.addEventListener("click", () => confirmOut(button.dataset.out, button));
  });

  els.guardOutList.querySelectorAll("[data-in]").forEach((button) => {
    button.addEventListener("click", () => confirmIn(button.dataset.in, button));
  });
}

function renderDashboard() {
  const now = new Date();
  setRollingNumber(els.countPending, countByStatus(STATUS.pending), "dashboard:pending");
  setRollingNumber(els.countApproved, countByStatus(STATUS.approved), "dashboard:approved");
  setRollingNumber(els.countOut, countByStatus(STATUS.out), "dashboard:out");
  setRollingNumber(els.countReturned, countByStatus(STATUS.returned), "dashboard:returned");
  setRollingNumber(els.countLate, outingRecords.filter((record) => record.lewat).length, "dashboard:late");
  setRollingNumber(els.countNotReturned, outingRecords.filter((record) => (
    record.status === STATUS.out && isAfterReturnLimit(now, record)
  )).length, "dashboard:not-returned");
  setRollingNumber(els.countEmergency, outingRecords.filter((record) => (
    record.jenis_permohonan === REQUEST_TYPE.emergency
  )).length, "dashboard:emergency");

  els.allRecordsList.innerHTML = outingRecords.length
    ? outingRecords.map((record) => recordCard(record, "dashboard")).join("")
    : emptyState("Belum ada rekod outing hari ini.");
}

function countByStatus(status) {
  return outingRecords.filter((record) => record.status === status).length;
}

function setOperationalActionLoading(button, loadingLabel) {
  if (!button || typeof button.closest !== "function") {
    return null;
  }

  const actionGroup = button.closest(".record-actions");
  if (!actionGroup) {
    return null;
  }

  const controls = Array.from(actionGroup.querySelectorAll("button"));
  const state = {
    actionGroup,
    activeButton: button,
    activeChildNodes: Array.from(button.childNodes),
    controls: controls.map((control) => ({ control, disabled: control.disabled })),
    groupHadAriaBusy: actionGroup.hasAttribute("aria-busy"),
    groupAriaBusy: actionGroup.getAttribute("aria-busy"),
    buttonHadAriaBusy: button.hasAttribute("aria-busy"),
    buttonAriaBusy: button.getAttribute("aria-busy")
  };

  controls.forEach((control) => {
    control.disabled = true;
  });

  const spinner = document.createElement("span");
  spinner.className = "student-submit-spinner operational-action-spinner";
  spinner.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.className = "operational-action-loading-label";
  label.textContent = loadingLabel;
  button.replaceChildren(spinner, label);
  button.classList.add("is-loading");
  button.setAttribute("aria-busy", "true");
  actionGroup.setAttribute("aria-busy", "true");
  return state;
}

function clearOperationalActionLoading(state) {
  if (!state) {
    return;
  }

  state.activeButton.replaceChildren(...state.activeChildNodes);
  state.activeButton.classList.remove("is-loading");
  state.controls.forEach(({ control, disabled }) => {
    control.disabled = disabled;
  });

  if (state.buttonHadAriaBusy) {
    state.activeButton.setAttribute("aria-busy", state.buttonAriaBusy);
  } else {
    state.activeButton.removeAttribute("aria-busy");
  }
  if (state.groupHadAriaBusy) {
    state.actionGroup.setAttribute("aria-busy", state.groupAriaBusy);
  } else {
    state.actionGroup.removeAttribute("aria-busy");
  }
}

// Senarai boleh dilukis semula semasa popup terbuka; cari semula butang yang sama.
function liveActionButtonV252(button) {
  if (!button || button.isConnected !== false || !button.dataset) return button;
  const same = Array.from(document.querySelectorAll("button")).find((item) => (
    Object.keys(button.dataset).length > 0
    && Object.keys(button.dataset).every((key) => item.dataset[key] === button.dataset[key])
  ));
  return same || button;
}

function wardenDecisionMessageV252(id, isApproval, specialDecision) {
  const record = outingRecords.find((item) => getRecordId(item) === id) || {};
  const lines = [
    isApproval ? "LULUSKAN PERMOHONAN" : "TOLAK PERMOHONAN",
    "",
    `Pelajar: ${record.studentName || record.nama || "-"} (${record.className || record.kelas || "-"})`
  ];
  if (isApproval && specialDecision !== undefined) {
    const vehicle = String(record.kenderaan_masuk || "").trim().toLowerCase() === "ya";
    lines.push(`${vehicle ? "Kenderaan masuk ITU" : "Permintaan khas"}: ${specialDecision ? "DIBENARKAN" : "TIDAK DIBENARKAN"}`);
  }
  lines.push("", "Teruskan?");
  return lines.join("\n");
}

// Sebab wajib. Batal = null (tidak menolak); teks terlalu pendek diminta semula tanpa hilang.
async function askRejectionReasonV254(id) {
  const record = outingRecords.find((item) => getRecordId(item) === id) || {};
  const student = `Pelajar: ${record.studentName || record.nama || "-"} (${record.className || record.kelas || "-"})`;
  let value = "";
  let hint = "Tulis sebab penolakan. Pelajar akan nampak sebab ini.";
  for (;;) {
    const input = await promptDialogV247(`TOLAK PERMOHONAN\n${student}\n\n${hint}`, value, { okText: "Tolak Permohonan", tone: "red" });
    if (input === null) return null;
    value = String(input).trim();
    if (value.length >= 5) return value.slice(0, 300);
    hint = "⚠️ Sebab wajib diisi, sekurang-kurangnya 5 aksara.";
  }
}

function setGuardProgressV252(text) {
  const loader = typeof window !== "undefined" ? window.ituLoading : null;
  if (!loader) return;
  if (text) loader.show(text, "Sila tunggu sebentar.");
  else loader.hide();
}

function applyGuardRecordV252(id, savedRecord) {
  if (!savedRecord || typeof savedRecord !== "object" || !savedRecord.request_id) return;
  const previous = findRecordById(id) || {};
  updateLocalRecord(id, () => ({
    ...mapLiveRecord(savedRecord),
    has_profile_photo: previous.has_profile_photo,
    photo_updated_at: previous.photo_updated_at
  }));
}

async function updateStatus(id, status, button) {
  if (!currentSession || currentSession.role !== "warden") {
    return;
  }

  if (wardenActionLocks[id]) {
    return;
  }

  const isApproval = status === STATUS.approved;
  const specialValue = button && button.dataset ? button.dataset.special : undefined;
  const specialDecision = specialValue === "1" ? true : (specialValue === "0" ? false : undefined);
  let rejectionReason = "Ditolak oleh warden.";
  if (!isApproval && typeof askRejectionReasonV254 === "function") {
    rejectionReason = await askRejectionReasonV254(id);
    if (rejectionReason === null || wardenActionLocks[id]) return;
    button = liveActionButtonV252(button);
  } else if (typeof confirmDialogV247 === "function") {
    if (!await confirmDialogV247(wardenDecisionMessageV252(id, isApproval, specialDecision))) return;
    if (wardenActionLocks[id]) return;
    button = liveActionButtonV252(button);
  }
  wardenActionLocks[id] = isApproval ? "approve" : "reject";
  const loadingState = setOperationalActionLoading(
    button,
    isApproval ? "Meluluskan..." : "Menolak..."
  );

  try {
    if (isLiveMode) {
      const action = status === STATUS.approved ? "approveRequest" : "rejectRequest";
      const updatedRecord = await apiPost(action, {
        request_id: id,
        nama_warden: currentSession.user.name,
        pin: currentSession.user.pin || "",
        catatan: status === STATUS.rejected ? rejectionReason : "",
        ...(isApproval && specialDecision !== undefined ? { permintaan_dibenarkan: specialDecision } : {})
      });
      applyAuthoritativeWardenRecordPerf01(id, updatedRecord);
      showSuccess(
        status === STATUS.approved ? "Permohonan telah diluluskan." : "Permohonan telah ditolak.",
        status === STATUS.approved ? approvalStatusLabel(currentSession.user) : "Ditolak"
      );
      reconcileWardenRecordsAfterActionPerf01();
      return updatedRecord;
    }

    outingRecords = outingRecords.map((record) => {
      if (record.id !== id) {
        return record;
      }

      return {
        ...record,
        status,
        ...(isApproval && specialDecision !== undefined ? { permintaan_status: specialDecision ? "DIBENARKAN" : "TIDAK_DIBENARKAN" } : {}),
        approvedAt: status === STATUS.approved ? new Date() : record.approvedAt,
        rejectedAt: status === STATUS.rejected ? new Date() : record.rejectedAt,
        ...(status === STATUS.rejected ? { catatan: rejectionReason } : {}),
        approvedBy: status === STATUS.approved ? currentSession.user.name : record.approvedBy,
        warden_approve_role: status === STATUS.approved ? normalizeWardenStaffRole(currentSession.user.staffRole) : record.warden_approve_role,
        rejectedBy: status === STATUS.rejected ? currentSession.user.name : record.rejectedBy
      };
    });
    render();
    showSuccess(
      status === STATUS.approved ? "Permohonan telah diluluskan." : "Permohonan telah ditolak.",
      status === STATUS.approved ? approvalStatusLabel(currentSession.user) : "Ditolak"
    );
  } catch (error) {
    showModeNotice(`Live API error: ${error.message}`);
    showError(error.message, "Tindakan Gagal");
  } finally {
    clearOperationalActionLoading(loadingState);
    delete wardenActionLocks[id];
  }
}

function applyAuthoritativeWardenRecordPerf01(id, record) {
  if (!record || typeof record !== "object") return;
  wardenMutationGenerationPerf01 += 1;
  const authoritativeRecord = mapLiveRecord(record);
  let replaced = false;
  outingRecords = outingRecords.map((existingRecord) => {
    if (getRecordId(existingRecord) !== id) return existingRecord;
    replaced = true;
    return authoritativeRecord;
  });
  if (!replaced) outingRecords.unshift(authoritativeRecord);
  render();
}

async function reconcileWardenRecordsAfterActionPerf01() {
  wardenReconcileRequestedGenerationPerf01 = wardenMutationGenerationPerf01;
  if (wardenReconcileInFlightPerf01) return wardenReconcileInFlightPerf01;

  wardenReconcileInFlightPerf01 = (async () => {
    while (true) {
      const reconciliationGeneration = wardenReconcileRequestedGenerationPerf01;
      try {
        const records = await fetchWardenOperationalRecordsPerf01(reconciliationGeneration);
        if (wardenMutationGenerationPerf01 === reconciliationGeneration) {
          applyWardenOperationalRecordsPerf01(records);
          render();
          updateWardenLastUpdated();
        }
      } catch (error) {
        console.error("Rekonsiliasi permohonan warden gagal.", error);
      }

      if (wardenReconcileRequestedGenerationPerf01 === reconciliationGeneration) break;
    }
  })().finally(() => {
    wardenReconcileInFlightPerf01 = null;
  });
  return wardenReconcileInFlightPerf01;
}

async function confirmOut(id, button) {
  if (!currentSession || currentSession.role !== "guard") {
    return;
  }

  if (isGuardActionPending(id)) {
    return;
  }

  const previousRecord = cloneRecord(findRecordById(id));
  if (!previousRecord) {
    return;
  }

  if (previousRecord.outAt || previousRecord.masa_keluar || previousRecord.status !== STATUS.approved) {
    showWarning("Rekod ini sudah tidak memerlukan pengesahan keluar.");
    return;
  }

  const studentLabel = previousRecord.studentName || previousRecord.nama || "pelajar ini";
  const classLabel = previousRecord.className || previousRecord.kelas || "-";
  const confirmMessage = [
    "SAHKAN KELUAR",
    "",
    `Pelajar: ${studentLabel} (${classLabel})`,
    "Tindakan ini merekodkan pelajar MENINGGALKAN kampus.",
    "",
    "Teruskan dengan Sahkan Keluar?"
  ].join("\n");
  if (!await confirmDialogV247(confirmMessage)) {
    return;
  }
  if (isGuardActionPending(id)) {
    return;
  }

  const now = new Date();
  setGuardActionPending(id, "out");
  const loadingState = setOperationalActionLoading(typeof liveActionButtonV252 === "function" ? liveActionButtonV252(button) : button, "Mengesahkan keluar...");
  if (typeof setGuardProgressV252 === "function") setGuardProgressV252("Mengesahkan keluar...");

  try {
    if (isLiveMode) {
      const savedRecord = await apiPost("confirmOut", {
        request_id: id,
        nama_guard: currentSession.user.name,
        pin: currentSession.user.pin || ""
      });
      if (typeof applyGuardRecordV252 === "function") applyGuardRecordV252(id, savedRecord);
      if (typeof setGuardProgressV252 === "function") setGuardProgressV252("");
      showSuccess("Pelajar telah disahkan keluar.", "Sahkan Keluar");
      await loadTodayRecords();
      return;
    }

    updateLocalRecord(id, (record) => ({
      ...record,
      status: STATUS.out,
      outAt: now,
      masa_keluar: record.masa_keluar || now,
      guardOutBy: currentSession.user.name,
      guard_keluar_by: currentSession.user.name
    }));
    showSuccess("Pelajar telah disahkan keluar.", "Sahkan Keluar");
  } catch (error) {
    showModeNotice(`Live API error: ${error.message}`);
    showError(getSafeGuardPolicyMessageV220(error) || "Gagal disimpan. Sila tekan Cuba Lagi.", "Tindakan Gagal");
  } finally {
    if (typeof setGuardProgressV252 === "function") setGuardProgressV252("");
    clearOperationalActionLoading(loadingState);
    clearGuardActionPending(id);
  }
}

async function confirmIn(id, button) {
  if (!currentSession || currentSession.role !== "guard") {
    return;
  }

  if (isGuardActionPending(id)) {
    return;
  }

  const previousRecord = cloneRecord(findRecordById(id));
  if (!previousRecord) {
    return;
  }

  if (!(previousRecord.outAt || previousRecord.masa_keluar) || previousRecord.returnedAt || previousRecord.masa_masuk || previousRecord.status !== STATUS.out) {
    showWarning("Rekod ini sudah tidak memerlukan pengesahan masuk.");
    return;
  }

  const studentLabel = previousRecord.studentName || previousRecord.nama || "pelajar ini";
  const classLabel = previousRecord.className || previousRecord.kelas || "-";
  const confirmMessage = [
    "SAHKAN MASUK",
    "",
    `Pelajar: ${studentLabel} (${classLabel})`,
    "Tindakan ini merekodkan pelajar TELAH KEMBALI ke kampus.",
    "",
    "Teruskan dengan Sahkan Masuk?"
  ].join("\n");
  if (!await confirmDialogV247(confirmMessage)) {
    return;
  }
  if (isGuardActionPending(id)) {
    return;
  }

  const guardReturnInput = await promptDialogV247("CATATAN MASUK\nCatatan untuk pengesahan MASUK (pilihan)", "", { okText: "Teruskan" });
  if (guardReturnInput === null) return; // Batal = jangan sahkan masuk.
  const guardReturnNote = guardReturnInput || "";
  if (isGuardActionPending(id)) {
    return;
  }
  const now = new Date();
  setGuardActionPending(id, "in");
  const loadingState = setOperationalActionLoading(typeof liveActionButtonV252 === "function" ? liveActionButtonV252(button) : button, "Mengesahkan masuk...");
  if (typeof setGuardProgressV252 === "function") setGuardProgressV252("Mengesahkan masuk...");

  try {
    if (isLiveMode) {
      const savedRecord = await apiPost("confirmIn", {
        request_id: id,
        nama_guard: currentSession.user.name,
        pin: currentSession.user.pin || "",
        catatan: guardReturnNote.trim()
      });
      if (typeof applyGuardRecordV252 === "function") applyGuardRecordV252(id, savedRecord);
      if (typeof setGuardProgressV252 === "function") setGuardProgressV252("");
      showSuccess("Pelajar telah disahkan masuk.", "Sahkan Masuk");
      await loadTodayRecords();
      return;
    }

    updateLocalRecord(id, (record) => ({
      ...record,
      status: STATUS.returned,
      lewat: isAfterReturnLimit(now, record),
      returnedAt: now,
      masa_masuk: record.masa_masuk || now,
      guardInBy: currentSession.user.name,
      guard_masuk_by: currentSession.user.name,
      selfie_status: RETURN_SELFIE_STATUS.pending,
      catatan: guardReturnNote.trim() || record.catatan || ""
    }));
    showSuccess("Pelajar telah disahkan masuk.", "Sahkan Masuk");
  } catch (error) {
    showModeNotice(`Live API error: ${error.message}`);
    showError("Gagal disimpan. Sila tekan Cuba Lagi.", "Tindakan Gagal");
  } finally {
    if (typeof setGuardProgressV252 === "function") setGuardProgressV252("");
    clearOperationalActionLoading(loadingState);
    clearGuardActionPending(id);
  }
}

function isGuardActionPending(id) {
  return Boolean(guardActionLocks[id]);
}

function setGuardActionPending(id, action) {
  guardActionLocks[id] = action || true;
}

function clearGuardActionPending(id) {
  delete guardActionLocks[id];
}

function findRecordById(id) {
  return outingRecords.find((record) => record.id === id || record.request_id === id);
}

function cloneRecord(record) {
  return record ? { ...record } : null;
}

function updateLocalRecord(id, updater) {
  outingRecords = outingRecords.map((record) => {
    if (record.id !== id && record.request_id !== id) {
      return record;
    }

    return updater(record);
  });
  render();
}

function restoreGuardActionFailure(id, previousRecord) {
  outingRecords = outingRecords.map((record) => (
    record.id === id || record.request_id === id
      ? { ...previousRecord, _guardActionFailed: true }
      : record
  ));
  render();
}

function mergeGuardActionSuccess(id, updatedRecord) {
  const mappedRecord = updatedRecord ? mapLiveRecord(updatedRecord) : null;
  updateLocalRecord(id, (record) => removeGuardPendingState({
    ...record,
    ...(mappedRecord || {})
  }));
}

function removeGuardPendingState(record) {
  const cleaned = { ...record };
  delete cleaned._guardActionPending;
  delete cleaned._guardActionFailed;
  return cleaned;
}

function recordCard(record, mode) {
  const actions = actionButtons(record, mode);
  if (mode === "guard-out" || mode === "guard-in") {
    return guardOperationalCard(record, mode, actions);
  }

  const statusDisplay = getContextualStatusDisplay(record);
  const emergencyBadge = record.jenis_permohonan === REQUEST_TYPE.emergency
    ? `<span class="badge badge-emergency">Kecemasan</span>`
    : "";
  const overnightBadge = record.jenis_permohonan === REQUEST_TYPE.overnight
    ? `<span class="badge badge-overnight">Pulang Bermalam</span>`
    : "";
  const notReturnedBadge = record.status === STATUS.out && isAfterReturnLimit(new Date(), record)
    ? `<span class="badge badge-not-returned">Belum Masuk</span>`
    : "";
  const vehicleDetail = record.butiran_kenderaan || "Tiada butiran";
  const emergencyDetail = emergencyDetailHtml(record);
  const overnightDetail = overnightDetailHtml(record, mode);
  const actorDetail = actorDetailHtml(record);
  const wardenNow = mode === "warden" ? new Date() : null;
  const wardenPriority = mode === "warden" ? getWardenPendingPriority(record, wardenNow) : null;
  const wardenPriorityHtml = mode === "warden" ? wardenPriorityPresentation(record, wardenNow) : "";
  const wardenUrgencyHtml = wardenOperationalUrgencyHtml(record, mode);
  const cardClasses = ["record-card"];
  if (record.jenis_permohonan === REQUEST_TYPE.overnight) cardClasses.push("overnight-card");
  if (mode === "warden") {
    cardClasses.push("warden-priority-card");
    if (wardenPriority.rank === 0) cardClasses.push("warden-priority-emergency");
    if (wardenPriority.rank === 1) cardClasses.push("warden-priority-departure");
  }
  const cardClass = cardClasses.join(" ");
  const cardAttrs = recordDataAttributes(record);
  const guardActionCue = mode === "guard-out"
    ? `<div class="guard-action-cue guard-action-cue-out"><strong>Tindakan Keluar</strong><span>Pastikan pelajar berada di pos sebelum disahkan meninggalkan kampus.</span></div>`
    : "";

  return `
    <article class="${cardClass}" ${cardAttrs}>
      <div class="record-top">
        <div class="record-person">
          ${profilePhotoMarkup(record.student_id || record.studentId, record.studentName || record.nama, "profile-photo-thumbnail", [record.className || record.kelas, record.student_id || record.studentId].filter(Boolean).join(" · "))}
          <div>
            <h3>${escapeHtml(record.studentName)}</h3>
            <div class="record-meta">${escapeHtml(record.id)} | ${escapeHtml(record.className)}</div>
          </div>
        </div>
        <div class="badge-stack">
          ${emergencyBadge}
          ${overnightBadge}
          ${notReturnedBadge}
          <span class="badge badge-${statusDisplay.key}">${statusDisplay.icon} ${escapeHtml(statusDisplay.label)}</span>
        </div>
      </div>
      ${wardenUrgencyHtml}
      ${wardenPriorityHtml}
      <div class="record-detail">
        <strong>Jenis Permohonan:</strong> ${escapeHtml(requestTypeLabel(record.jenis_permohonan))}<br>
        <strong>Tujuan:</strong> ${escapeHtml(record.purpose)}<br>
        <strong>Lokasi:</strong> ${escapeHtml(record.location)}<br>
        <strong>Kenderaan:</strong> ${escapeHtml(record.jenis_kenderaan)}<br>
        <strong>Butiran Kenderaan:</strong> ${escapeHtml(vehicleDetail)}
        ${plannedTimingDetailHtmlV241(record)}
        ${emergencyDetail}
        ${overnightDetail}
        ${actorDetail}
      </div>
      <div class="record-times">
        <span>Mohon: ${escapeHtml(formatShortDateTimeV241(record.requestedAt || record.masa_mohon))}</span>
        <span>Lulus/Tolak: ${escapeHtml(formatShortDateTimeV241(record.approvedAt || record.rejectedAt))}</span>
        <span>Keluar: ${escapeHtml(formatShortDateTimeV241(record.outAt))}</span>
        <span>Masuk: ${escapeHtml(formatShortDateTimeV241(record.returnedAt))}</span>
      </div>
      ${typeof specialRequestHtmlV251 === "function" ? specialRequestHtmlV251(record) : ""}
      ${guardActionCue}
      ${actions}
      ${guardianContactShortcutHtml(record, mode)}
    </article>
  `;
}

function guardOperationalCard(record, mode, actions) {
  const isCheckout = mode === "guard-out";
  const requestId = getRecordId(record);
  const cardClass = record.jenis_permohonan === REQUEST_TYPE.overnight || record.jenis_permohonan === REQUEST_TYPE.semester
    ? "record-card overnight-card guard-operational-card"
    : "record-card guard-operational-card";
  const studentName = record.studentName || record.nama || "-";
  const className = record.className || record.kelas || "-";
  const requestType = requestTypeLabel(record.jenis_permohonan);
  const statusDisplay = getContextualStatusDisplay(record);
  const emergencyReason = String(record.sebab_kecemasan || "").trim();
  const emergencyNote = String(record.catatan_kecemasan || "").trim();
  const emergencyLines = [];
  if (emergencyReason) emergencyLines.push(`<strong>Sebab Kecemasan:</strong> ${escapeHtml(emergencyReason)}`);
  if (emergencyNote) emergencyLines.push(`<strong>Catatan:</strong> ${escapeHtml(emergencyNote)}`);
  const emergencySafety = record.jenis_permohonan === REQUEST_TYPE.emergency && emergencyLines.length
    ? `<div class="guard-emergency-safety">${emergencyLines.join("<br>")}</div>`
    : "";
  const emergencyBadge = record.jenis_permohonan === REQUEST_TYPE.emergency
    ? `<span class="badge badge-emergency">Kecemasan</span>`
    : "";
  const urgencyHtml = guardOperationalUrgencyHtml(record);
  const actionHeading = isCheckout ? "TINDAKAN KELUAR" : "TINDAKAN MASUK";
  const directionLabel = isCheckout ? "PELAJAR AKAN KELUAR" : "PELAJAR PULANG";
  const actionInstruction = isCheckout
    ? "Pastikan pelajar berada di pos sebelum disahkan meninggalkan kampus."
    : "Pastikan pelajar telah kembali ke kampus.";

  return `
    <article class="${cardClass}" ${recordDataAttributes(record)}>
      <div class="record-top">
        <div class="record-person">
          ${profilePhotoMarkup(record.student_id || record.studentId, studentName, "profile-photo-thumbnail", [className, record.student_id || record.studentId].filter(Boolean).join(" · "))}
          <div>
            <h3>${escapeHtml(studentName)}</h3>
            <div class="record-meta">${escapeHtml(requestId || "-")} | ${escapeHtml(className)}</div>
          </div>
        </div>
        <div class="badge-stack">
          ${emergencyBadge}
          <span class="badge badge-request-type">${escapeHtml(requestType)}</span>
          <span class="badge badge-${statusDisplay.key}">${statusDisplay.icon} ${escapeHtml(statusDisplay.label)}</span>
        </div>
      </div>
      ${emergencySafety}
      ${urgencyHtml}
      ${typeof specialRequestHtmlV251 === "function" ? specialRequestHtmlV251(record) : ""}
      ${typeof ridePlateInfoHtmlV255 === "function" ? ridePlateInfoHtmlV255(record) : ""}
      <div class="guard-action-cue ${isCheckout ? "guard-action-cue-out" : "guard-action-cue-in"}">
        <span class="guard-direction-label">${directionLabel}</span>
        <strong>${actionHeading}</strong>
        <span>${actionInstruction}</span>
      </div>
      ${actions}
    </article>
  `;
}

function guardOperationalUrgencyHtml(record) {
  const urgency = record && record.operational_urgency;
  if (!urgency || typeof urgency !== "object" || Array.isArray(urgency)) return "";
  const state = String(urgency.state || "").trim().toUpperCase();
  const labels = {
    NORMAL: "Normal",
    DUE_SOON: "Hampir Waktu Pulang",
    LATE: "Lewat",
    CRITICAL: "Kritikal",
    ACTION_REQUIRED: "Tindakan Segera"
  };
  if (urgency.applicable === false || urgency.timing_valid === false || !labels[state]) return "";
  const stateClass = state.toLowerCase().replace(/_/g, "-");
  return `<div class="guard-urgency guard-urgency-${stateClass}" role="status"><span>Keutamaan Pulang</span><strong>${escapeHtml(labels[state])}</strong></div>`;
}

function getGuardReturnTiming(record, now) {
  const deadline = getExpectedReturnDate(record) || getGuardDailyReturnDeadline(record, now);
  const requiresExplicitReturn = record && (
    record.jenis_permohonan === REQUEST_TYPE.overnight ||
    record.jenis_permohonan === REQUEST_TYPE.semester
  );
  const isLate = deadline
    ? now.getTime() > deadline.getTime()
    : (!requiresExplicitReturn && isAfterReturnLimit(now, record));
  return {
    expectedDisplay: deadline ? formatDisplayDateTime(deadline) : expectedReturnDisplay(record),
    isLate,
    label: isLate && deadline
      ? `Lewat ${formatGuardOverdueDuration(now.getTime() - deadline.getTime())}`
      : (isLate ? "Lewat" : "Dalam tempoh dibenarkan")
  };
}

function getGuardDailyReturnDeadline(record, now) {
  if (record && (record.jenis_permohonan === REQUEST_TYPE.overnight || record.jenis_permohonan === REQUEST_TYPE.semester)) {
    return null;
  }

  const parts = getKualaLumpurParts(now);
  return parseFlexibleDate(`${parts.year}-${parts.month}-${parts.day} 22:00`);
}

function formatGuardOverdueDuration(milliseconds) {
  const totalMinutes = Math.max(1, Math.floor(milliseconds / 60000));
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  const parts = [];
  if (days) parts.push(`${days} hari`);
  if (hours) parts.push(`${hours} jam`);
  if (minutes || !parts.length) parts.push(`${minutes} minit`);
  return parts.join(" ");
}

function recordDataAttributes(record) {
  const status = record.status || "";
  const requestType = record.jenis_permohonan || "";
  const isOvernight = requestType === REQUEST_TYPE.overnight;
  const isNormal = requestType === REQUEST_TYPE.normal;
  const isEmergency = requestType === REQUEST_TYPE.emergency;
  const isOut = status === STATUS.out;
  const isDone = status === STATUS.returned || status === "SELESAI";
  const isPending = status === STATUS.pending;
  const isLate = Boolean(record.lewat) || (isOut && isAfterReturnLimit(new Date(), record));

  return [
    `id="${recordDomId(getRecordId(record))}"`,
    `data-record-card="1"`,
    `data-request-type="${escapeHtml(requestType)}"`,
    `data-record-status="${escapeHtml(status)}"`,
    `data-filter-normal="${isNormal ? "1" : "0"}"`,
    `data-filter-overnight="${isOvernight ? "1" : "0"}"`,
    `data-filter-emergency="${isEmergency ? "1" : "0"}"`,
    `data-filter-pending="${isPending ? "1" : "0"}"`,
    `data-filter-out="${isOut ? "1" : "0"}"`,
    `data-filter-late="${isLate ? "1" : "0"}"`,
    `data-filter-done="${isDone ? "1" : "0"}"`
  ].join(" ");
}

function recordDomId(recordOrId) {
  const rawId = typeof recordOrId === "object" ? getRecordId(recordOrId) : recordOrId;
  const safeId = String(rawId || "record").replace(/[^a-z0-9_-]/gi, "-");
  return `record-card-${safeId}`;
}

function actorDetailHtml(record) {
  const lines = [];

  if (record.approvedBy) {
    lines.push(`<strong>Diluluskan Oleh:</strong> ${escapeHtml(record.approvedBy)}`);
  }

  if (record.rejectedBy) {
    lines.push(`<strong>Ditolak Oleh:</strong> ${escapeHtml(record.rejectedBy)}`);
  }

  if (record.guardOutBy) {
    lines.push(`<strong>Sahkan Keluar Oleh:</strong> ${escapeHtml(record.guardOutBy)}`);
  }

  if (record.guardInBy) {
    lines.push(`<strong>Sahkan Masuk Oleh:</strong> ${escapeHtml(record.guardInBy)}`);
  }

  return lines.length ? `<br>${lines.join("<br>")}` : "";
}

function emergencyDetailHtml(record) {
  if (record.jenis_permohonan !== REQUEST_TYPE.emergency) {
    return "";
  }

  return `<br>
        <strong>Sebab Kecemasan:</strong> ${escapeHtml(record.sebab_kecemasan || "-")}<br>
        <strong>Catatan Kecemasan:</strong> ${escapeHtml(record.catatan_kecemasan || "-")}`;
}

function overnightDetailHtml(record, mode) {
  if (record.jenis_permohonan !== REQUEST_TYPE.overnight) {
    return "";
  }

  const expectedReturn = expectedReturnDisplay(record);
  const lateReturnLine = isAfterReturnLimit(new Date(), record)
    ? `<br><strong class="late-return-warning">Lewat Pulang Ke Asrama</strong>`
    : "";
  const guardLine = mode === "guard-out" || mode === "guard-in"
    ? `<br><strong>Pulang ke asrama dijangka:</strong> ${escapeHtml(expectedReturn)}`
    : "";

  return `<br>
        <strong>Tarikh Keluar:</strong> ${escapeHtml(formatDisplayDate(record.tarikh || record.requestedAt || record.masa_mohon))}<br>
        <strong>Tarikh Pulang Ke Asrama:</strong> ${escapeHtml(formatDisplayDate(record.tarikh_balik || record.returnDate))}<br>
        <strong>Masa Dijangka Pulang Ke Asrama:</strong> ${escapeHtml(formatExpectedReturnTime(record.masa_balik_dijangka || record.expectedReturnTime))}<br>
        <strong>Destinasi Bermalam:</strong> ${escapeHtml(record.location || record.lokasi || "-")}<br>
        <strong>Tujuan Pulang Bermalam:</strong> ${escapeHtml(record.purpose || record.tujuan || "-")}
        ${lateReturnLine}
        ${guardLine}`;
}

function guardianContactHtml(phone) {
  const displayPhone = formatPhoneDisplay(phone);
  if (!displayPhone || displayPhone === "-") {
    return "";
  }

  const hrefPhone = String(displayPhone).replace(/[^\d+]/g, "");
  return hrefPhone
    ? `<br><a class="guardian-call-link" href="tel:${escapeHtml(hrefPhone)}">Hubungi Waris</a>`
    : "";
}

function expectedReturnDisplay(record) {
  const dateText = formatDisplayDate(record.tarikh_balik || record.returnDate);
  const timeText = formatExpectedReturnTime(record.masa_balik_dijangka || record.expectedReturnTime);
  if (dateText === "-" && timeText === "-") {
    return "-";
  }
  if (dateText === "-") return timeText;
  if (timeText === "-") return dateText;
  return `${dateText}, ${timeText}`;
}

function formatExpectedReturnTime(value) {
  const normalizedTime = normalizeTimeOnlyValue(value);
  if (!normalizedTime) return "-";
  return formatDisplayTime(parseFlexibleDate(`2000-01-01 ${normalizedTime}`));
}

function requestTypeLabel(requestType) {
  const rows = typeof operationalOutingTypesV220 !== "undefined" && Array.isArray(operationalOutingTypesV220)
    ? operationalOutingTypesV220
    : [];
  const configured = rows.find((type) => type.type_code === requestType);
  if (configured && configured.display_name) return configured.display_name;
  return REQUEST_TYPE_LABEL[requestType] || requestType;
}

function actionButtons(record, mode) {
  if (record._guardActionPending) {
    const label = record._guardActionPending === "out" ? "Menyimpan Keluar..." : "Menyimpan Masuk...";
    return `
      <div class="record-actions">
        <button class="action-button" type="button" disabled>${label}</button>
      </div>
    `;
  }

  if (mode === "warden" && typeof hasSpecialRequestV251 === "function" && hasSpecialRequestV251(record)) {
    const vehicle = String(record.kenderaan_masuk || "").trim().toLowerCase() === "ya";
    return `
      <div class="record-actions special-request-actions">
        <button class="action-button approve-button" type="button" data-approve="${record.id}" data-special="1">${vehicle ? "Luluskan + Kenderaan Masuk" : "Luluskan + Permintaan"}</button>
        <button class="action-button approve-button approve-only-button" type="button" data-approve="${record.id}" data-special="0">Luluskan Outing Sahaja</button>
        <button class="action-button reject-button" type="button" data-reject="${record.id}">Tolak</button>
      </div>
    `;
  }

  if (mode === "warden") {
    return `
      <div class="record-actions">
        <button class="action-button approve-button" type="button" data-approve="${record.id}">Luluskan</button>
        <button class="action-button reject-button" type="button" data-reject="${record.id}">Tolak</button>
      </div>
    `;
  }

  if (mode === "guard-out" && record.status === STATUS.approved && !record.outAt && !record.masa_keluar) {
    return `
      <div class="record-actions">
        <button class="action-button out-button" type="button" data-out="${record.id}">Sahkan Keluar</button>
      </div>
    `;
  }

  if (mode === "guard-in" && record.status === STATUS.out && (record.outAt || record.masa_keluar) && !record.returnedAt && !record.masa_masuk) {
    return `
      <div class="record-actions">
        <button class="action-button in-button" type="button" data-in="${record.id}">Sahkan Masuk</button>
      </div>
    `;
  }

  return "";
}

function badgeClass(status) {
  if (status === STATUS.pending) return "badge-pending";
  if (status === STATUS.approved) return "badge-approved";
  if (status === STATUS.rejected) return "badge-rejected";
  if (status === STATUS.out) return "badge-out";
  if (status === STATUS.returned) return "badge-returned";
  if (status === STATUS.studentCancelled) return "badge-cancelled";
  if (status === STATUS.adminClosed) return "badge-cancelled";
  return "";
}

// Popup 3D dalam app (assets/dialog.js); fallback ke dialog pelayar jika belum dimuat.
async function confirmDialogV247(message, opts) {
  const win = typeof window === "undefined" ? null : window;
  if (win && typeof win.ituConfirm === "function") return win.ituConfirm(message, opts);
  return win && typeof win.confirm === "function" ? win.confirm(message) : true;
}

async function promptDialogV247(message, defaultValue, opts) {
  const win = typeof window === "undefined" ? null : window;
  if (win && typeof win.ituPrompt === "function") return win.ituPrompt(message, defaultValue, opts);
  return win && typeof win.prompt === "function" ? win.prompt(message, defaultValue) : defaultValue;
}

function formatTime(value) {
  if (!value) {
    return "-";
  }

  return formatDisplayTime(value);
}

const BM_MONTHS_SHORT_V241 = ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogos", "Sep", "Okt", "Nov", "Dis"];

// Kad Warden/Guard: tunjuk tarikh ringkas + masa supaya jelas bila permohonan dibuat.
function formatShortDateTimeV241(value) {
  if (!value) return "-";
  const date = parseFlexibleDate(value);
  if (!date) return formatTime(value);
  const parts = getKualaLumpurParts(date);
  return `${Number(parts.day)} ${BM_MONTHS_SHORT_V241[Number(parts.month) - 1]}, ${formatDisplayTime(date)}`;
}

// Link Google Maps daripada pin lokasi pelajar (lokasi_lat/lokasi_lng); kosong jika tiada pin sah.
function locationPinLinkHtmlV249(record) {
  if (!record) return "";
  const latText = String(record.lokasi_lat === undefined || record.lokasi_lat === null ? "" : record.lokasi_lat).trim();
  const lngText = String(record.lokasi_lng === undefined || record.lokasi_lng === null ? "" : record.lokasi_lng).trim();
  const lat = Number(latText);
  const lng = Number(lngText);
  if (!latText || !lngText || !Number.isFinite(lat) || !Number.isFinite(lng)) return "";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lat.toFixed(6) + "," + lng.toFixed(6))}`;
  return `<a class="location-pin-link" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener">📍 Buka di Google Maps</a>`;
}

// Masa dirancang keluar (jika pelajar isi) dan masa dijangka pulang untuk jenis bukan bermalam/semester.
// Sheet lama menyimpan telefon sebagai nombor, jadi 0 di depan hilang.
function guardianPhoneTextV252(value) {
  const text = String(value === undefined || value === null ? "" : value).trim();
  return /^(?!1[38]00)[13-9]\d{7,9}$/.test(text) ? `0${text}` : text;
}

function studentTimingDetailHtmlV252(record) {
  const lines = [];
  if (record.tarikh) lines.push(`<strong>Tarikh Keluar:</strong> ${escapeHtml(formatDisplayDate(record.tarikh))}`);
  const planned = normalizeTimeOnlyValue(record.masa_keluar_dirancang);
  if (planned) lines.push(`<strong>Masa Dirancang Keluar:</strong> ${escapeHtml(formatExpectedReturnTime(planned))}`);
  const expected = expectedReturnDisplay(record);
  if (expected && expected !== "-") lines.push(`<strong>Dijangka Pulang:</strong> ${escapeHtml(expected)}`);
  return lines.length ? `<br>${lines.join("<br>")}` : "";
}

function plannedTimingDetailHtmlV241(record) {
  if (!record) return "";
  const lines = [];
  const plannedDeparture = normalizeTimeOnlyValue(record.masa_keluar_dirancang);
  if (plannedDeparture) {
    lines.push(`<strong>Masa Dirancang Keluar:</strong> ${escapeHtml(formatExpectedReturnTime(plannedDeparture))}`);
  }
  const pinLink = locationPinLinkHtmlV249(record);
  if (pinLink) {
    lines.push(`<strong>Pin Lokasi:</strong> ${pinLink}`);
  }
  const type = record.jenis_permohonan;
  if (type !== REQUEST_TYPE.overnight && type !== REQUEST_TYPE.semester) {
    if (record.tarikh) lines.push(`<strong>Tarikh Keluar:</strong> ${escapeHtml(formatDisplayDate(record.tarikh))}`);
    const expectedReturn = expectedReturnDisplay(record);
    if (expectedReturn && expectedReturn !== "-") {
      lines.push(`<strong>Dijangka Pulang:</strong> ${escapeHtml(expectedReturn)}`);
    }
  }
  return lines.length ? `<br>${lines.join("<br>")}` : "";
}

function formatDisplayDateTime(value) {
  const date = parseFlexibleDate(value);
  if (!date) {
    return "-";
  }

  const parts = getKualaLumpurParts(date);
  return `${parts.day} ${BM_MONTHS[Number(parts.month) - 1]} ${parts.year}, ${formatDisplayTime(date)}`;
}

function formatDisplayDate(value) {
  const date = parseFlexibleDate(value);
  if (!date) {
    return "-";
  }

  const parts = getKualaLumpurParts(date);
  return `${parts.day} ${BM_MONTHS[Number(parts.month) - 1]} ${parts.year}`;
}

function formatDisplayTime(value) {
  const date = parseFlexibleDate(value);
  if (!date) {
    return "-";
  }

  return date.toLocaleTimeString("ms-MY", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kuala_Lumpur"
  }).replace("AM", "PG").replace("PM", "PTG");
}

function parseFlexibleDate(value) {
  if (!value) {
    return null;
  }

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }

  const text = String(value).trim();
  if (!text) {
    return null;
  }

  const normalizedText = /^\d{4}-\d{2}-\d{2}$/.test(text)
    ? `${text}T00:00:00+08:00`
    : text.replace(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}(:\d{2})?)$/, "$1T$2+08:00");
  const date = new Date(normalizedText);
  return Number.isNaN(date.getTime()) ? null : date;
}

function getKualaLumpurParts(date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Kuala_Lumpur"
  }).formatToParts(date);

  return parts.reduce((result, part) => {
    if (part.type !== "literal") {
      result[part.type] = part.value;
    }
    return result;
  }, {});
}

function formatPhoneDisplay(value) {
  if (value === null || value === undefined || String(value).trim() === "") {
    return "-";
  }

  const text = String(value).trim();
  if (text.startsWith("0") || text.startsWith("+")) {
    return text;
  }

  if (/^\d{9}$/.test(text) && text.startsWith("1")) {
    return `0${text}`;
  }

  return text;
}

function escapeDisplayDateTime(value) {
  return escapeHtml(formatDisplayDateTime(value));
}

function escapeDisplayTime(value) {
  return escapeHtml(formatDisplayTime(value));
}

function escapeDisplayPhone(value) {
  return escapeHtml(formatPhoneDisplay(value));
}

function normalizeValue(value) {
  return String(value || "").trim().toLowerCase();
}

function emptyState(message) {
  return `<div class="empty-state">${message}</div>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function updateClock() {
  const now = new Date();
  els.todayDate.textContent = new Intl.DateTimeFormat("ms-MY", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kuala_Lumpur"
  }).format(now);
  els.todayDay.textContent = new Intl.DateTimeFormat("ms-MY", {
    weekday: "long",
    timeZone: "Asia/Kuala_Lumpur"
  }).format(now);
  els.currentTime.textContent = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Kuala_Lumpur"
  }).format(now);
}

function updatePulangBermalamFields() {
  const isOvernight = els.requestTypeSelect && els.requestTypeSelect.value === REQUEST_TYPE.overnight;
  const isEmergency = els.requestTypeSelect && els.requestTypeSelect.value === REQUEST_TYPE.emergency;
  if (!els.overnightFields) {
    return;
  }

  els.overnightFields.classList.toggle("active", isOvernight);
  els.emergencyFields.classList.toggle("active", isOvernight || isEmergency);
  els.returnDateInput.required = isOvernight;
  els.expectedReturnTimeInput.required = isOvernight;
  els.guardianPhoneInput.required = isOvernight || isEmergency;
  els.guardianRelationSelect.required = isOvernight || isEmergency;

  const emergencyTitle = els.emergencyFields ? els.emergencyFields.querySelector("h3") : null;
  if (emergencyTitle) {
    emergencyTitle.textContent = isOvernight ? "Maklumat Waris" : "Maklumat Kecemasan";
  }

  [els.emergencyReasonInput, els.emergencyNoteInput].forEach((field) => {
    if (!field) {
      return;
    }
    field.hidden = isOvernight;
    if (field.previousElementSibling) {
      field.previousElementSibling.hidden = isOvernight;
    }
  });

  if (els.purposeInput && els.purposeInput.previousElementSibling) {
    els.purposeInput.previousElementSibling.textContent = isOvernight ? "Tujuan Pulang Bermalam" : "Tujuan Outing";
  }

  if (els.locationInput && els.locationInput.previousElementSibling) {
    els.locationInput.previousElementSibling.textContent = isOvernight ? "Alamat / Destinasi Bermalam" : "Lokasi Outing";
  }
}

if (els.requestTypeSelect) {
  els.requestTypeSelect.addEventListener("change", updatePulangBermalamFields);
}

function getTodayDateInputValue() {
  const parts = getKualaLumpurParts(new Date());
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function validatePulangBermalamRequest() {
  if (!els.requestTypeSelect || els.requestTypeSelect.value !== REQUEST_TYPE.overnight) {
    return "";
  }

  const config = getSelectedStudentOutingTypeConfigV200();
  const configMessage = config ? validateStudentOutingTypeConfigV200(config) : "";
  if (configMessage) return configMessage;

  const now = new Date();
  const parts = getKualaLumpurParts(now);
  const todayKey = `${parts.year}-${parts.month}-${parts.day}`;
  const returnDate = els.returnDateInput ? els.returnDateInput.value : "";
  const expectedReturnTime = els.expectedReturnTimeInput ? els.expectedReturnTimeInput.value : "";

  if (!config && (!returnDate || !expectedReturnTime)) {
    return "Tarikh Pulang Ke Asrama dan Masa Dijangka Pulang Ke Asrama diperlukan untuk Pulang Bermalam.";
  }

  if (returnDate < todayKey) {
    return "Tarikh Pulang Ke Asrama tidak boleh lebih awal daripada tarikh keluar.";
  }
    return "";
}

if (els.requestForm) {
  els.requestForm.addEventListener("submit", (event) => {
    const message = validatePulangBermalamRequest();
    if (!message) {
      if (!isLiveMode && els.requestTypeSelect && els.requestTypeSelect.value === REQUEST_TYPE.overnight) {
        window.setTimeout(syncMockPulangBermalamRecord, 0);
      }
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
    els.studentMessage.textContent = message;
    showError(message, "Permohonan Tidak Sah");
  }, true);
}

function syncMockPulangBermalamRecord() {
  const returnDate = els.returnDateInput ? els.returnDateInput.value : "";
  const expectedReturnTime = els.expectedReturnTimeInput ? els.expectedReturnTimeInput.value : "";
  const target = outingRecords
    .filter((record) => record.jenis_permohonan === REQUEST_TYPE.overnight && !record.tarikh_balik)
    .sort((a, b) => {
      const dateA = parseFlexibleDate(a.requestedAt || a.masa_mohon || a.tarikh);
      const dateB = parseFlexibleDate(b.requestedAt || b.masa_mohon || b.tarikh);
      return (dateB ? dateB.getTime() : 0) - (dateA ? dateA.getTime() : 0);
    })[0];

  if (!target) {
    return;
  }

  target.tarikh = target.tarikh || getTodayDateInputValue();
  target.hari = target.hari || getDayNameFromDateInput(target.tarikh);
  target.tarikh_balik = returnDate;
  target.hari_balik = getDayNameFromDateInput(returnDate);
  target.masa_balik_dijangka = expectedReturnTime;
  render();
}

const mapLiveRecordWithoutPulangBermalamFields = mapLiveRecord;
mapLiveRecord = function mapLiveRecordWithPulangBermalamFields(record) {
  const mapped = mapLiveRecordWithoutPulangBermalamFields(record);
  return {
    ...mapped,
    tarikh: toMalaysiaDateKeyV251(record.tarikh || mapped.tarikh || ""),
    permintaan_khas: record.permintaan_khas || "",
    kenderaan_masuk: isRideHailingV254(record.jenis_kenderaan) ? "" : record.kenderaan_masuk || "",
    permintaan_status: record.permintaan_status || "",
    hari: record.hari || mapped.hari || "",
    tarikh_balik: toMalaysiaDateKeyV251(record.tarikh_balik || mapped.tarikh_balik || ""),
    hari_balik: record.hari_balik || mapped.hari_balik || "",
    masa_balik_dijangka: normalizeTimeOnlyValue(record.masa_balik_dijangka || mapped.masa_balik_dijangka),
    masa_keluar_dirancang: normalizeTimeOnlyValue(record.masa_keluar_dirancang || mapped.masa_keluar_dirancang),
    lokasi_lat: record.lokasi_lat || mapped.lokasi_lat || "",
    lokasi_lng: record.lokasi_lng || mapped.lokasi_lng || "",
    masa_keluar: record.masa_keluar || mapped.masa_keluar || "",
    masa_masuk: record.masa_masuk || mapped.masa_masuk || "",
    guard_keluar_by: record.guard_keluar_by || mapped.guard_keluar_by || "",
    guard_masuk_by: record.guard_masuk_by || mapped.guard_masuk_by || "",
    telefon_waris: record.telefon_waris || mapped.telefon_waris || "",
    hubungan_waris: record.hubungan_waris || mapped.hubungan_waris || "",
    tujuan: record.tujuan || mapped.tujuan || mapped.purpose || "",
    lokasi: record.lokasi || mapped.lokasi || mapped.location || "",
    selfie_status: record.selfie_status || mapped.selfie_status || "",
    selfie_file_id: record.selfie_file_id || mapped.selfie_file_id || "",
    selfie_url: record.selfie_url || mapped.selfie_url || "",
    masa_selfie: record.masa_selfie || mapped.masa_selfie || "",
    selfie_telegram_message_id: record.selfie_telegram_message_id || mapped.selfie_telegram_message_id || ""
  };
};

function getDayNameFromDateInput(value) {
  if (!value) {
    return "";
  }

  const date = parseFlexibleDate(value);
  if (!date) {
    return "";
  }

  return new Intl.DateTimeFormat("ms-MY", {
    weekday: "long",
    timeZone: "Asia/Kuala_Lumpur"
  }).format(date);
}

function isAfterReturnLimit(date, record) {
  if (record && record.jenis_permohonan === REQUEST_TYPE.overnight) {
    const expectedReturn = getExpectedReturnDate(record);
    return expectedReturn ? date.getTime() > expectedReturn.getTime() : false;
  }

  // Semua jenis lain: ikut tarikh balik jika ada; tiada masa = had asrama 10:00 malam.
  if (record && record.tarikh_balik) {
    const deadline = getExpectedReturnDate(record) || parseFlexibleDate(`${record.tarikh_balik} 22:00`);
    if (deadline) return date.getTime() > deadline.getTime();
  }
  // Jenis selain outing harian tanpa tarikh balik tidak boleh dianggap lewat.
  if (record && record.jenis_permohonan && ![REQUEST_TYPE.normal, REQUEST_TYPE.weekend, REQUEST_TYPE.emergency].includes(record.jenis_permohonan)) {
    return false;
  }

  const hour = Number(new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    hour12: false,
    timeZone: "Asia/Kuala_Lumpur"
  }).format(date));
  const minute = Number(new Intl.DateTimeFormat("en-GB", {
    minute: "2-digit",
    timeZone: "Asia/Kuala_Lumpur"
  }).format(date));

  return hour > 22 || (hour === 22 && minute > 0);
}

function getExpectedReturnDate(record) {
  const returnDate = record.tarikh_balik || record.returnDate;
  const returnTime = normalizeTimeOnlyValue(record.masa_balik_dijangka || record.expectedReturnTime);
  if (!returnDate || !returnTime) {
    return null;
  }

  return parseFlexibleDate(`${returnDate} ${String(returnTime).slice(0, 5)}`);
}

const loadLiveMastersOriginal = loadLiveMasters;
loadLiveMasters = async function loadLiveMastersWithStudentLoadingState() {
  setStudentDropdownState("loading");
  const studentRequest = apiGet("getStudentLoginDirectory");
  wardenDirectoryLoadPromisePerf01 = apiGet("getWardens").then((rows) => {
    updateWardenMasterList(rows);
  }).catch((error) => {
    console.warn("Gagal memuatkan senarai warden.", error);
  });
  guardDirectoryLoadPromisePerf01 = apiGet("getGuards").then((rows) => {
    updateGuardMasterList(rows);
  }).catch((error) => {
    console.warn("Gagal memuatkan senarai guard.", error);
  });

  try {
    const directory = normalizeStudentLoginDirectoryV240(await studentRequest);
    applyStudentLoginDirectoryV240(directory);
    isLiveMode = true;
    dataModeMessage = "Live Mode: Google Sheets";
    updateDataModeIndicator();
    renderStudentDropdownState(students);
  } catch (error) {
    console.error("Gagal memuatkan senarai pelajar dari Google Sheets.", error);
    isLiveMode = true;
    dataModeMessage = "Live Mode: Google Sheets";
    updateDataModeIndicator();
    setStudentDropdownState("failed");
    showStudentLoadFailurePanel();
    showModeNotice("Gagal memuatkan data dari Google Sheets. Sila tekan Cuba Lagi.");
  }

};

function setStudentDropdownState(state) {
  const stateText = {
    loading: "Memuatkan senarai pelajar...",
    failed: "Gagal memuatkan senarai pelajar",
    empty: "Tiada pelajar ditemui"
  };

  if (!els.studentLoginSelect) {
    return;
  }

  els.studentLoginSelect.innerHTML = `<option value="">${escapeHtml(stateText[state] || "")}</option>`;
  els.studentLoginSelect.disabled = state !== "loaded";
  setStudentLoginDisabled(state !== "loaded");
}

function renderStudentDropdownState(liveStudents) {
  clearStudentLoadFailurePanel();

  if (!Array.isArray(liveStudents) || liveStudents.length === 0) {
    setStudentDropdownState("empty");
    return;
  }

  ensureStudentLoginClassSelection(liveStudents);
  renderStudentLoginClassFilter();
  const filteredStudents = filterStudentsByLoginClass(liveStudents);
  if (!filteredStudents.length) {
    const selectedGroup = (studentLoginDirectoryV240.groups || []).find((group) => group.key === selectedStudentLoginClass);
    const className = selectedGroup ? selectedGroup.label : (selectedStudentLoginClass || "A2");
    els.studentLoginSelect.innerHTML = `<option value="">Tiada pelajar ${escapeHtml(className)} ditemui.</option>`;
    els.studentLoginSelect.disabled = true;
    setStudentLoginDisabled(true);
    return;
  }

  els.studentLoginSelect.disabled = false;
  setStudentLoginDisabled(false);
  els.studentLoginSelect.innerHTML = filteredStudents.map((student) => (
    `<option value="${escapeHtml(student.id)}">${escapeHtml(student.name)}</option>`
  )).join("");
}

function ensureStudentLoginClassSelection(studentList) {
  const directoryGroups = (studentLoginDirectoryV240.groups || []).filter((group) => group.students && group.students.length);
  if (directoryGroups.length) {
    const selectedExists = directoryGroups.some((group) => group.key === selectedStudentLoginClass);
    if (!studentLoginClassInitialized || !selectedExists) {
      selectedStudentLoginClass = directoryGroups[0].key;
      studentLoginClassInitialized = true;
    }
    return;
  }
  if (studentLoginClassInitialized) {
    return;
  }

  const a2HasStudents = filterStudentsByLoginClass(studentList, "A2").length > 0;
  const a3HasStudents = filterStudentsByLoginClass(studentList, "A3").length > 0;

  if (a2HasStudents) {
    selectedStudentLoginClass = "A2";
    studentLoginClassInitialized = true;
    return;
  }

  if (a3HasStudents) {
    selectedStudentLoginClass = "A3";
    studentLoginClassInitialized = true;
  }
}

function filterStudentsByLoginClass(studentList, className = selectedStudentLoginClass) {
  const filtered = (studentList || []).filter((student) => (
    student.loginGroupKey ? student.loginGroupKey === className : getStudentLoginClass(student) === className
  ));
  if (filtered.length || hasA2OrA3Student(studentList)) {
    return filtered;
  }
  return ALLOW_MOCK_MODE ? studentList : filtered;
}

function hasA2OrA3Student(studentList) {
  return (studentList || []).some((student) => ["A2", "A3"].includes(getStudentLoginClass(student)));
}

function getStudentLoginClass(student) {
  const rawClass = String((student && (student.kelas || student.className || student.class || student.kelas_pelajar)) || "")
    .trim()
    .toUpperCase();
  const match = rawClass.match(/\bA[23]\b/);
  return match ? match[0] : rawClass;
}

function setStudentLoginDisabled(disabled) {
  const button = els.studentLoginPanel ? els.studentLoginPanel.querySelector('button[type="submit"]') : null;
  if (button) {
    button.disabled = disabled;
  }
}

function buildMockStudentLoginDirectoryV240() {
  const activeStudents = mockAdminStudentsV200.filter((student) => student.status === "AKTIF");
  if (!mockStudentGroupConfigEnabledV240) {
    const legacyGroups = ["A2", "A3"].map((code) => ({
      key: code,
      label: code,
      students: activeStudents.filter((student) => student.kelas === code)
        .map((student) => ({ student_id: student.student_id, nama: student.nama }))
    }));
    const liStudents = activeStudents.filter((student) => student.kelas === "LI");
    if (liStudents.length) {
      legacyGroups.push({ key: "LI", label: "LI", students: liStudents.map((student) => ({ student_id: student.student_id, nama: student.nama })) });
    }
    return { mode: "legacy", groups: legacyGroups };
  }
  const groups = [];
  mockAdminStudentGroupsV240.filter((group) => group.active).sort((left, right) => left.sort_order - right.sort_order)
    .forEach((group) => {
      const groupStudents = activeStudents.filter((student) => student.kelas === group.group_code);
      if (!group.institution_required && groupStudents.length) {
        groups.push({ key: `GROUP:${group.group_code}`, label: group.display_name, students: groupStudents.map((student) => ({ student_id: student.student_id, nama: student.nama })) });
        return;
      }
      mockAdminLiInstitutionsV240.filter((institution) => institution.active).sort((left, right) => left.sort_order - right.sort_order)
        .forEach((institution) => {
          const represented = groupStudents.filter((student) => student.institution_code === institution.institution_code);
          if (represented.length) groups.push({
            key: `GROUP:${group.group_code}:${institution.institution_code}`,
            label: `${group.display_name} ${institution.display_name}`,
            students: represented.map((student) => ({ student_id: student.student_id, nama: student.nama }))
          });
        });
    });
  return { mode: "dynamic", groups: groups };
}

function normalizeStudentLoginDirectoryV240(response) {
  if (!response || typeof response !== "object" || !["legacy", "dynamic"].includes(response.mode) || !Array.isArray(response.groups)) {
    throw new Error("Format direktori login pelajar tidak sah.");
  }
  const groups = response.groups.map((group) => {
    const key = String(group && group.key || "").trim();
    const label = String(group && group.label || "").trim();
    const entries = Array.isArray(group && group.students) ? group.students : [];
    if (!key || !label) throw new Error("Kumpulan login pelajar tidak sah.");
    const normalizedStudents = entries.map((student) => {
      const id = String(student && student.student_id || "").trim();
      const name = String(student && student.nama || "").trim();
      if (!id || !name) throw new Error("Rekod direktori login pelajar tidak sah.");
      return { student_id: id, nama: name };
    });
    return { key, label, students: normalizedStudents };
  }).filter((group) => response.mode === "legacy" || group.students.length > 0);
  return { mode: response.mode, groups: groups, fallback: response.fallback === true };
}

function applyStudentLoginDirectoryV240(directory) {
  studentLoginDirectoryV240 = directory;
  students = directory.groups.flatMap((group) => group.students.map((student) => ({
    id: student.student_id,
    student_id: student.student_id,
    name: student.nama,
    nama: student.nama,
    loginGroupKey: group.key
  })));
  if (ALLOW_MOCK_MODE) {
    students.forEach((student) => {
      const mockStudent = mockAdminStudentsV200.find((item) => item.student_id === student.student_id);
      if (mockStudent) student.no_matrik = mockStudent.no_matrik;
    });
  }
  studentLoginClassInitialized = false;
  ensureStudentLoginClassSelection(students);
  renderStudentLoginClassFilter();
  renderStudentDropdownState(students);
}

function normalizeStudentListResponse(response) {
  const rows = extractArrayResponse(response, "students");
  const normalized = rows
    .map((row) => normalizeStudentRow(row))
    .filter(Boolean);

  if (rows.length > 0 && normalized.length === 0) {
    throw new Error("Format data pelajar tidak dikenali.");
  }

  return normalized;
}

function normalizeStudentRow(row) {
  if (!row || typeof row !== "object") {
    console.warn("Rekod pelajar bukan objek.");
    return null;
  }

  const id = String(row.student_id || row.id || "").trim();
  const name = String(row.nama || row.name || "").trim();
  const className = String(row.kelas || row.className || row.class || "").trim();

  if (!id || !name || !className) {
    console.warn("Rekod pelajar tidak lengkap.");
    return null;
  }

  return {
    id,
    student_id: id,
    name,
    nama: name,
    className,
    kelas: className
  };
}

function updateWardenMasterList(response) {
  const rows = extractArrayResponse(response, "wardens");
  wardens = rows
    .map((row) => row && typeof row === "object" ? String(row.nama_warden || row.name || "").trim() : String(row || "").trim())
    .filter(Boolean);

  if (els.wardenSelect) {
    els.wardenSelect.innerHTML = wardens.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
  }
}

function updateGuardMasterList(response) {
  const rows = extractArrayResponse(response, "guards");
  guards = rows
    .map((row) => row && typeof row === "object" ? String(row.nama_guard || row.name || "").trim() : String(row || "").trim())
    .filter(Boolean);

  if (els.guardSelect) {
    els.guardSelect.innerHTML = guards.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
  }
}

function extractArrayResponse(response, label) {
  if (Array.isArray(response)) {
    return response;
  }

  if (response && Array.isArray(response.data)) {
    return response.data;
  }

  console.warn(`Respons ${label} bukan array.`);
  throw new Error(`Respons ${label} tidak sah.`);
}

async function retryLoadStudentsOnly() {
  setStudentDropdownState("loading");
  clearStudentLoadFailurePanel();

  try {
    const response = await apiGet("getStudentLoginDirectory");
    applyStudentLoginDirectoryV240(normalizeStudentLoginDirectoryV240(response));
    isLiveMode = true;
    dataModeMessage = "Live Mode: Google Sheets";
    updateDataModeIndicator();
    renderStudentDropdownState(students);
  } catch (error) {
    console.error("Cuba Lagi gagal memuatkan senarai pelajar.", error);
    setStudentDropdownState("failed");
    showStudentLoadFailurePanel();
  }
}

function showStudentLoadFailurePanel() {
  if (els.studentLoginMessage) {
    els.studentLoginMessage.textContent = "Gagal memuatkan data dari Google Sheets. Sila tekan Cuba Lagi.";
  }

  const button = ensureStudentRetryButton();
  if (button) {
    button.hidden = false;
    button.disabled = false;
  }
}

function clearStudentLoadFailurePanel() {
  if (els.studentLoginMessage && els.studentLoginMessage.textContent.indexOf("Gagal memuatkan") !== -1) {
    els.studentLoginMessage.textContent = "";
  }

  const button = document.querySelector("#studentLoadRetryButton");
  if (button) {
    button.hidden = true;
    button.disabled = false;
  }
}

function ensureStudentRetryButton() {
  if (!els.studentLoginPanel || !els.studentLoginMessage) {
    return null;
  }

  let button = document.querySelector("#studentLoadRetryButton");
  if (!button) {
    button = document.createElement("button");
    button.id = "studentLoadRetryButton";
    button.type = "button";
    button.className = "live-retry-button";
    button.textContent = "Cuba Lagi";
    button.addEventListener("click", retryLoadStudentsOnly);
    els.studentLoginMessage.insertAdjacentElement("afterend", button);
  }

  return button;
}

const setupAppVersionUiOriginal = setupAppVersionUi;
setupAppVersionUi = function setupAppVersionUiWithHardRefresh() {
  setupAppVersionUiOriginal();
  setupRefreshPageTrackingV152();
};

function setupRefreshPageTrackingV152() {
  if (document.body && document.body.dataset.refreshPageTrackingV152 === "1") {
    return;
  }

  if (document.body) {
    document.body.dataset.refreshPageTrackingV152 = "1";
  }

  document.querySelectorAll("[data-role-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const role = button.dataset.roleChoice;
      if (role === "monitor") {
        setActiveRefreshPageV152("monitoring");
        return;
      }
      setActiveRefreshPageV152(role === "student" ? "student" : role || "access");
    });
  });

  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      setActiveRefreshPageV152(button.dataset.tab === "pelajar" ? "student" : button.dataset.tab || "access");
    });
  });

}

function setActiveRefreshPageV152(page) {
  activeRefreshPage = page || "access";
  try {
    if (document.body) {
      document.body.dataset.activeRefreshPage = activeRefreshPage;
    }
  } catch (error) {
    console.warn("Status halaman aktif tidak dapat disimpan.", error);
  }
}

function getActiveRefreshPageV152() {
  if (els.publicMonitoringPanel && !els.publicMonitoringPanel.hidden) {
    return "monitoring";
  }

  if (currentSession && currentSession.role === "admin" && activeAdminSectionV200 === "statistics") {
    return "statistics";
  }

  if (isWorkspaceActive(els.appWorkspace)) {
    const activeTab = document.querySelector("#appWorkspace .tab-button.active");
    if (activeTab && activeTab.dataset.tab) {
      return activeTab.dataset.tab === "pelajar" ? "student" : activeTab.dataset.tab;
    }

    if (currentSession && currentSession.role) {
      return currentSession.role === "student" ? "student" : currentSession.role;
    }
  }

  return activeRefreshPage || (document.body && document.body.dataset.activeRefreshPage) || "access";
}

function isValidStudentSessionV152() {
  return Boolean(currentSession && currentSession.role === "student" && currentSession.user);
}

async function refreshStudentLoginStateV152() {
  setActiveRefreshPageV152("student");
  showStudentLoginPageV152();
  await refreshAccessScreenMasters();
}

function showStudentLoginPageV152() {
  try {
    if (els.appWorkspace) els.appWorkspace.classList.remove("active");
    deactivatePublicMonitoringPanelV200();
    if (els.accessScreen) els.accessScreen.classList.remove("hidden");
    hideLoginPanels();
    if (els.studentLoginPanel) els.studentLoginPanel.classList.add("active");
  } catch (error) {
    console.warn("Paparan log masuk pelajar tidak dapat dipulihkan.", error);
  }
}

function isWorkspaceActive(workspace) {
  return Boolean(workspace && workspace.classList && workspace.classList.contains("active"));
}

function isValidActiveSession() {
  return Boolean(
    currentSession &&
    currentSession.role &&
    currentSession.user &&
    (currentSession.user.name || currentSession.user.nama || currentSession.user.nama_warden || currentSession.user.nama_guard)
  );
}

async function refreshActiveStudentSession() {
  showSignedInTab("pelajar");

  try {
    if (els.studentRecordsList) {
      els.studentRecordsList.innerHTML = emptyState("Memuatkan rekod pelajar...");
    }
  } catch (error) {
    console.warn("Paparan loading pelajar gagal dikemas kini.", error);
  }

  const tasks = [loadTodayRecords()];
  if (isLiveMode) {
    tasks.push(loadLiveMasters());
  }

  const results = await Promise.allSettled(tasks);
  const failed = results.filter((result) => result.status === "rejected");
  if (failed.length === results.length) {
    throw failed[0].reason || new Error("Data pelajar gagal dimuat semula.");
  }

  showSignedInTab("pelajar");
  if (typeof render === "function") {
    render();
  }
}

async function refreshSignedInWorkspace() {
  const activeTab = document.querySelector(".tab-button.active");
  const tabName = activeTab ? activeTab.dataset.tab : (currentSession && currentSession.role) || "dashboard";

  showSignedInTab(tabName);
  await loadTodayRecords();
  showSignedInTab(tabName);
}

async function refreshAccessScreenMasters() {
  try {
    setStudentDropdownState("loading");
  } catch (error) {
    console.warn("Paparan loading senarai pelajar gagal dikemas kini.", error);
  }

  try {
    await loadLiveMasters();
  } catch (error) {
    console.error("Gagal memuatkan semula data log masuk.", error);
    try {
      setStudentDropdownState("failed");
      showStudentLoadFailurePanel();
    } catch (uiError) {
      console.warn("Paparan gagal muat senarai pelajar tidak dapat dikemas kini.", uiError);
    }
    throw error;
  }
}

function showSignedInTab(tabName) {
  try {
    if (els.accessScreen) {
      els.accessScreen.classList.add("hidden");
    }

    if (els.appWorkspace) {
      els.appWorkspace.classList.add("active");
    }

    deactivatePublicMonitoringPanelV200();

    document.querySelectorAll(".tab-button").forEach((button) => {
      button.classList.toggle("active", button.dataset.tab === tabName);
    });

    document.querySelectorAll("#appWorkspace .tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === tabName);
    });
    updateFooterActionsVisibility();
  } catch (error) {
    console.warn("Paparan semasa tidak dapat dikekalkan sepenuhnya.", error);
  }
}

function showStaffDashboardLoading(role) {
  showStaffDashboardTab(role);

  if (role === "warden") {
    const message = "Memuatkan senarai permohonan...";
    if (els.wardenList) els.wardenList.innerHTML = emptyState(message);
    if (els.wardenApprovedList) els.wardenApprovedList.innerHTML = emptyState(message);
    return;
  }

  if (role === "guard") {
    const message = "Memuatkan rekod keluar masuk...";
    if (els.guardApprovedList) els.guardApprovedList.innerHTML = emptyState(message);
    if (els.guardOutList) els.guardOutList.innerHTML = emptyState(message);
    if (els.guardVehiclesList) els.guardVehiclesList.innerHTML = emptyState(message);
    if (els.guardVehiclesCount) els.guardVehiclesCount.textContent = "…";
  }
}

function showStaffDashboardTab(role) {
  const targetTab = role === "guard" ? "guard" : "warden";

  if (els.accessScreen) {
    els.accessScreen.classList.add("hidden");
  }

  if (els.appWorkspace) {
    els.appWorkspace.classList.add("active");
  }

  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === targetTab);
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === targetTab);
  });
  updateFooterActionsVisibility();
}

const renderOriginalV15 = render;
render = function renderWithOperationalMonitoring() {
  renderOriginalV15();
  enhanceOperationalMonitoringV15();
};

const refreshMonitoringRecordsOriginalV15 = typeof refreshMonitoringRecords === "function" ? refreshMonitoringRecords : null;
if (refreshMonitoringRecordsOriginalV15) {
  refreshMonitoringRecords = async function refreshMonitoringRecordsWithOperationalMonitoring() {
    await refreshMonitoringRecordsOriginalV15();
    enhanceOperationalMonitoringV15();
  };
}

function enhanceOperationalMonitoringV15() {
  ensureOvernightMonitoringSectionsV15();
  renderOvernightNotReturnedSectionsV15();
  ensureGuardSearchV18();
  ensureQuickFiltersV15();
  ensureCsvExportButtonsV15();
  updateFooterActionsVisibility();
}

function normalizeGuardSearchQueryV18(value) {
  return String(value || "").trim().toLocaleLowerCase("ms-MY");
}

function guardRecordSearchValuesV18(record) {
  const item = record || {};
  return [
    item.studentName,
    item.nama,
    item.name,
    item.student_id,
    item.studentId,
    item.no_matrik,
    item.noMatrik,
    item.request_id,
    item.id,
    item.className,
    item.kelas
  ];
}

function guardRecordMatchesSearchV18(record, query) {
  const normalizedQuery = normalizeGuardSearchQueryV18(query);
  if (!normalizedQuery) return true;
  // No. plat: abaikan jarak dan sengkang, jadi "jxg1393" sepadan dengan "JXG 1393".
  const compact = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const plateQuery = compact(normalizedQuery);
  if (plateQuery.length >= 2 && compact(record && record.butiran_kenderaan).includes(plateQuery)) return true;
  return guardRecordSearchValuesV18(record).some((value) => (
    String(value || "").toLocaleLowerCase("ms-MY").includes(normalizedQuery)
  ));
}

function filterGuardRecordsBySearchV18(records) {
  return records.filter((record) => guardRecordMatchesSearchV18(record, guardSearchQueryV18));
}

function guardOperationalEmptyMessageV18(normalMessage) {
  return normalizeGuardSearchQueryV18(guardSearchQueryV18)
    ? "Tiada pelajar sepadan dengan carian."
    : normalMessage;
}

function renderGuardSearchResultsV18() {
  if (!currentSession || currentSession.role !== "guard") return;
  renderGuard();
  renderOvernightNotReturnedSectionsV15();
  ensureQuickFiltersV15();
}

function updateGuardSearchClearV18() {
  if (els.guardSearchClear) {
    els.guardSearchClear.hidden = !String(guardSearchQueryV18 || "").length;
  }
}

function resetGuardSearchV18() {
  guardSearchQueryV18 = "";
  if (els.guardStudentSearch) els.guardStudentSearch.value = "";
  updateGuardSearchClearV18();
}

function ensureGuardSearchV18() {
  if (!els.guardStudentSearch || !els.guardSearchClear) return;
  if (els.guardStudentSearch.value !== guardSearchQueryV18) {
    els.guardStudentSearch.value = guardSearchQueryV18;
  }
  updateGuardSearchClearV18();
  if (els.guardStudentSearch.dataset.guardSearchReady === "1") return;
  els.guardStudentSearch.dataset.guardSearchReady = "1";
  els.guardStudentSearch.addEventListener("input", () => {
    guardSearchQueryV18 = els.guardStudentSearch.value;
    updateGuardSearchClearV18();
    renderGuardSearchResultsV18();
  });
  els.guardSearchClear.addEventListener("click", () => {
    resetGuardSearchV18();
    renderGuardSearchResultsV18();
    els.guardStudentSearch.focus();
  });
}

const QUICK_FILTERS_V15 = [
  ["all", "Semua"],
  ["normal", "Outing Harian"],
  ["overnight", "Pulang Bermalam"],
  ["semester", "Cuti Semester"],
  ["pending", "Menunggu Kelulusan"],
  ["out", "Sedang Keluar"],
  ["late", "Lewat"],
  ["done", "Selesai Hari Ini"]
];

const GUARD_QUICK_FILTERS_V15 = [
  ["all", "Semua"],
  ["normal", "Outing Harian"],
  ["overnight", "Pulang Bermalam"],
  ["semester", "Cuti Semester"],
  ["emergency", "Kecemasan"],
  ["late", "Lewat"]
];

const GUARD_FILTER_EMPTY_MESSAGES_V15 = {
  approved: {
    all: "Tiada pelajar yang telah diluluskan untuk keluar.",
    normal: "Tiada rekod Outing Harian yang sedia untuk keluar.",
    overnight: "Tiada rekod Pulang Bermalam yang sedia untuk keluar.",
    semester: "Tiada rekod Cuti Semester yang sedia untuk keluar.",
    emergency: "Tiada rekod Kecemasan yang sedia untuk keluar.",
    late: "Tiada rekod lewat yang sedia untuk keluar."
  },
  out: {
    all: "Tiada pelajar sedang keluar.",
    normal: "Tiada rekod Outing Harian yang sedang keluar.",
    overnight: "Tiada rekod Pulang Bermalam yang sedang bermalam.",
    semester: "Tiada rekod Cuti Semester yang sedang bercuti.",
    emergency: "Tiada rekod Kecemasan yang sedang keluar.",
    late: "Tiada pelajar lewat pulang ke asrama."
  }
};

function guardFilterEmptyMessageV15(container, filterValue) {
  if (typeof guardSearchQueryV18 !== "undefined" && String(guardSearchQueryV18 || "").trim()) {
    return "Tiada pelajar sepadan dengan carian.";
  }
  const section = container === els.guardApprovedList ? "approved" : "out";
  return GUARD_FILTER_EMPTY_MESSAGES_V15[section][filterValue] || "Tiada rekod untuk filter ini.";
}

function ensureQuickFiltersV15() {
  ensureQuickFilterGroupV15("warden", [els.wardenList, els.wardenApprovedList], els.wardenList, QUICK_FILTERS_V15, "Tiada permohonan menunggu tindakan.");
  const guardOvernightList = document.querySelector("#guardOvernightNotReturnedSection [data-overnight-not-returned-list]");
  ensureQuickFilterGroupV15(
    "guard",
    [els.guardApprovedList, els.guardOutList, guardOvernightList],
    els.guardApprovedList,
    GUARD_QUICK_FILTERS_V15,
    guardFilterEmptyMessageV15
  );
}

function ensureQuickFilterGroupV15(scope, containers, anchor, filters, emptyMessage) {
  if (!anchor) {
    return;
  }

  const existingGroup = document.querySelector(`[data-filter-scope="${scope}"]`);
  if (existingGroup) {
    const activeButton = existingGroup.querySelector(".quick-filter-button.active");
    applyQuickFilterV15(containers, activeButton ? activeButton.dataset.filterValue : "all", emptyMessage);
    return;
  }

  const group = document.createElement("div");
  group.className = "quick-filter-bar";
  group.dataset.filterScope = scope;
  group.innerHTML = filters.map(([value, label], index) => (
    `<button class="quick-filter-button${index === 0 ? " active" : ""}" type="button" data-filter-value="${value}">${label}</button>`
  )).join("");
  if (scope === "guard" && els.guardOperationalControls) {
    const searchControl = els.guardOperationalControls.querySelector("#guardSearchControl");
    els.guardOperationalControls.insertBefore(group, searchControl || null);
  } else {
    anchor.parentNode.insertBefore(group, anchor);
  }
  group.querySelectorAll("[data-filter-value]").forEach((button) => {
    button.addEventListener("click", () => {
      group.querySelectorAll("[data-filter-value]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      applyQuickFilterV15(containers, button.dataset.filterValue, emptyMessage);
    });
  });
}

function applyQuickFilterV15(containers, filterValue, emptyMessage) {
  containers.filter(Boolean).forEach((container) => {
    const cards = Array.from(container.querySelectorAll('[data-record-card="1"]'));
    const generatedEmpty = container.querySelector("[data-filter-empty='1']");
    if (generatedEmpty) generatedEmpty.remove();
    const contextualEmptyMessage = typeof emptyMessage === "function"
      ? emptyMessage(container, filterValue)
      : emptyMessage || "Tiada rekod untuk filter ini.";
    if (!cards.length) {
      const empty = container.querySelector(".empty-state") || document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = contextualEmptyMessage;
      if (!empty.parentNode) container.appendChild(empty);
      return;
    }

    let visibleCount = 0;
    cards.forEach((card) => {
      const key = `filter${capitalizeFilterKeyV15(filterValue)}`;
      const visible = filterValue === "all" || card.dataset[key] === "1";
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (visibleCount === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.dataset.filterEmpty = "1";
      empty.textContent = contextualEmptyMessage;
      container.appendChild(empty);
    }
  });
}

function capitalizeFilterKeyV15(value) {
  return String(value || "").charAt(0).toUpperCase() + String(value || "").slice(1);
}

function ensureOvernightMonitoringSectionsV15() {
  ensureOvernightSectionV15("guardOvernightNotReturnedSection", "Masuk · Belum Pulang Ke Asrama", els.guardOutList);
}

function ensureOvernightSectionV15(id, title, anchor) {
  if (!anchor || document.querySelector(`#${id}`)) return;
  const section = document.createElement("section");
  section.className = "operational-section";
  section.id = id;
  section.innerHTML = `
    <h3 class="list-title guard-list-title guard-list-title-in">${escapeHtml(title)}</h3>
    <p class="guard-list-hint">Keutamaan pemantauan untuk Pulang Bermalam dan Cuti Semester.</p>
    <div class="record-list" data-overnight-not-returned-list="1"></div>
  `;
  anchor.parentNode.insertBefore(section, anchor.nextSibling);
}

function renderOvernightNotReturnedSectionsV15() {
  renderOvernightListV15("#guardOvernightNotReturnedSection [data-overnight-not-returned-list]", "guard-in");
}

function renderOvernightListV15(selector, mode) {
  const list = document.querySelector(selector);
  if (!list) return;
  const records = filterGuardRecordsBySearchV18(uniqueRecordsByRequestId(outingRecords.filter(isOvernightNotReturnedV15)));
  list.innerHTML = records.length
    ? records.map((record) => recordCard(record, mode)).join("")
    : emptyState(guardOperationalEmptyMessageV18("Tiada rekod Pulang Bermalam yang belum pulang."));
  list.querySelectorAll("[data-in]").forEach((button) => {
    button.addEventListener("click", () => confirmIn(button.dataset.in, button));
  });
}

function isOvernightNotReturnedV15(record) {
  return record &&
    record.status === STATUS.out &&
    (record.jenis_permohonan === REQUEST_TYPE.overnight || record.jenis_permohonan === REQUEST_TYPE.semester) &&
    Boolean(record.outAt || record.masa_keluar) &&
    !record.returnedAt &&
    !record.masa_masuk;
}

function ensureCsvExportButtonsV15() {
  const reportActions = els.adminReportActions || document.querySelector("#adminReportActions");
  if (!reportActions || document.querySelector("#exportTodayCsvButton")) return;
  const todayButton = document.createElement("button");
  todayButton.id = "exportTodayCsvButton";
  todayButton.className = "secondary-action admin-report-button";
  todayButton.type = "button";
  todayButton.textContent = "Muat Turun Laporan Hari Ini";
  todayButton.addEventListener("click", () => exportRecordsCsvV15("today"));
  const monthButton = document.createElement("button");
  monthButton.id = "exportMonthCsvButton";
  monthButton.className = "secondary-action admin-report-button";
  monthButton.type = "button";
  monthButton.textContent = "Muat Turun Laporan Bulanan";
  monthButton.addEventListener("click", () => exportRecordsCsvV15("month"));
  reportActions.appendChild(todayButton);
  reportActions.appendChild(monthButton);
}

function exportRecordsCsvV15(scope) {
  try {
    const now = new Date();
    const parts = getKualaLumpurParts(now);
    const todayKey = `${parts.year}-${parts.month}-${parts.day}`;
    const monthKey = `${parts.year}-${parts.month}`;
    const records = outingRecords.filter((record) => {
      const recordDate = normalizeRecordDateKeyV15(record.tarikh || record.requestedAt || record.masa_mohon);
      return scope === "month" ? recordDate.indexOf(monthKey) === 0 : recordDate === todayKey;
    });
    if (!records.length) {
      showWarning("Tiada rekod untuk dimuat turun.");
      return;
    }
    downloadCsvV15(recordsToCsvV15(records), `eouting-${scope}-${scope === "month" ? monthKey : todayKey}.csv`);
  } catch (error) {
    console.error("CSV export gagal.", error);
    showError("Laporan CSV gagal dimuat turun.", "Export Gagal");
  }
}

function normalizeRecordDateKeyV15(value) {
  const date = parseFlexibleDate(value);
  if (!date) return "";
  const parts = getKualaLumpurParts(date);
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function recordsToCsvV15(records) {
  const columns = ["request_id", "tarikh", "hari", "jenis_permohonan", "no_matrik", "nama", "kelas", "tujuan", "lokasi", "telefon_waris", "status", "masa_mohon", "masa_approve", "masa_keluar", "masa_masuk", "lewat", "tarikh_balik", "hari_balik", "masa_balik_dijangka", "catatan"];
  const rows = records.map((record) => columns.map((column) => csvEscapeV15(recordCsvValueV15(record, column))).join(","));
  return [columns.join(","), ...rows].join("\r\n");
}

function recordCsvValueV15(record, column) {
  const aliases = {
    request_id: record.request_id || record.id,
    nama: record.nama || record.studentName,
    kelas: record.kelas || record.className,
    tujuan: record.tujuan || record.purpose,
    lokasi: record.lokasi || record.location,
    masa_mohon: record.masa_mohon || record.requestedAt,
    masa_approve: record.masa_approve || record.approvedAt || record.rejectedAt,
    masa_keluar: record.masa_keluar || record.outAt,
    masa_masuk: record.masa_masuk || record.returnedAt
  };
  return aliases[column] !== undefined ? aliases[column] : record[column];
}

function csvEscapeV15(value) {
  const text = value === null || value === undefined ? "" : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function downloadCsvV15(csv, filename) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ensureReleaseNotesV15() {
  const footer = document.querySelector(".app-footer");
  if (!footer) return;
  if (document.querySelector("#releaseNotesButton")) {
    updateFooterActionsVisibility();
    return;
  }
  const button = document.createElement("button");
  button.id = "releaseNotesButton";
  button.className = "system-refresh-button";
  button.type = "button";
  button.textContent = `Apa yang baharu v${APP_VERSION}`;
  button.addEventListener("click", toggleReleaseNotesV15);
  footer.appendChild(button);
  updateFooterActionsVisibility();
}

function toggleReleaseNotesV15() {
  let panel = document.querySelector("#releaseNotesPanel");
  if (!panel) {
    panel = document.createElement("section");
    panel.id = "releaseNotesPanel";
    panel.className = "release-notes-panel";
    panel.innerHTML = `
      <h3>Apa yang baharu v${APP_VERSION}</h3>
      <ul>
        <li>Modul Admin disusun dalam satu dashboard dengan Statistik bersepadu</li>
        <li>Foto profil private menggunakan thumbnail pantas dan preview penuh apabila diminta</li>
        <li>Pemantauan Warden dan Guard memaparkan foto bagi pengguna yang sah</li>
        <li>KPI tahunan bergerak dan penghantaran borang selamat melalui kekunci Enter</li>
        <li>Bukti selfie outing kekal berasingan daripada foto profil pelajar</li>
      </ul>
      <h3>Sejarah v1.6.26</h3>
      <ul>
        <li>Hapus kad dan butang Sahkan Masuk berganda pada dashboard Guard</li>
        <li>Asingkan Pulang Bermalam dan Cuti Semester ke bahagian Belum Pulang Ke Asrama</li>
        <li>Selaraskan quick filter Guard selepas refresh dan auto-refresh</li>
      </ul>
      <h3>Sejarah v1.6.6</h3>
      <ul>
        <li>Pulang Bermalam monitoring</li>
        <li>Belum Pulang / Lewat Pulang Ke Asrama</li>
        <li>Quick filters</li>
        <li>Catatan Guard semasa masuk</li>
        <li>Export CSV</li>
        <li>Audit log</li>
        <li>Hubungi Waris</li>
        <li>Hotfix refresh kekal pada paparan aktif</li>
        <li>Hotfix Pelajar, Pemantauan Semasa dan Statistik refresh in-place</li>
        <li>Sokongan permohonan Cuti Semester</li>
        <li>Pemantauan Cuti Semester / Belum Pulang Ke Asrama</li>
        <li>Hotfix butang hantar pelajar tidak lagi gagal semasa render</li>
        <li>Hotfix paparan medan Cuti Semester pada borang pelajar</li>
        <li>Hotfix medan waris dan tarikh Cuti Semester dipaparkan dengan betul</li>
        <li>Refactor kawalan medan borang mengikut jenis permohonan</li>
        <li>Hotfix format masa pulang Cuti Semester pada kad rekod</li>
        <li>Kemas paparan butang utiliti bawah untuk Warden sahaja</li>
        <li>Loading and refresh improvements from v1.4.x</li>
      </ul>
    `;
    const footer = document.querySelector(".app-footer");
    footer.parentNode.insertBefore(panel, footer);
    panel.hidden = true;
  }
  panel.hidden = !panel.hidden;
}

const recordCardOriginalV160 = recordCard;
recordCard = function recordCardWithSemesterSupport(record, mode) {
  let html = recordCardOriginalV160(record, mode);
  html = sanitizeReturnTimeHtmlV165(html, record);
  if (!record || record.jenis_permohonan !== REQUEST_TYPE.semester || mode === "guard-in" || mode === "guard-out") {
    return html;
  }

  html = html.replace('data-record-card="1"', 'data-record-card="1" data-filter-semester="1"');
  const details = `
    <div class="record-meta semester-return-meta">
      <span class="status-badge">Cuti Semester</span>
      <span>Tarikh Keluar: ${escapeHtml(formatDisplayDateV160(record.tarikh || record.requestedAt || record.masa_mohon))}</span>
      <span>Tarikh Pulang Ke Asrama: ${escapeHtml(formatDisplayDateV160(record.tarikh_balik))}</span>
      <span>Masa Dijangka Pulang Ke Asrama: ${escapeHtml(formatDisplayTimeV165(record.masa_balik_dijangka))}</span>
      <span>Pulang ke asrama dijangka: ${escapeHtml(formatExpectedReturnV160(record))}</span>
      ${record.telefon_waris ? `<span>Hubungi Waris: ${escapeHtml(guardianPhoneTextV252(record.telefon_waris))}</span>` : ""}
      ${isHostelReturnLateV160(record) ? '<span class="status-badge rejected">Lewat Pulang Ke Asrama</span>' : ""}
    </div>
  `;
  const articleCloseIndex = html.lastIndexOf("</article>");
  if (articleCloseIndex !== -1) {
    return html.slice(0, articleCloseIndex) + details + html.slice(articleCloseIndex);
  }

  const divCloseIndex = html.lastIndexOf("</div>");
  return divCloseIndex === -1 ? html + details : html.slice(0, divCloseIndex) + details + html.slice(divCloseIndex);
};

function sanitizeReturnTimeHtmlV165(html, record) {
  if (!html || !record || !record.masa_balik_dijangka) {
    return html;
  }

  const rawTime = String(record.masa_balik_dijangka);
  const displayTime = formatDisplayTimeV165(record.masa_balik_dijangka);
  return html
    .replaceAll(escapeHtml(rawTime), escapeHtml(displayTime))
    .replaceAll(rawTime, displayTime);
}

function updateFooterActionsVisibility() {
  const activeTab = document.querySelector("#appWorkspace .tab-button.active");
  const isWardenScreen = Boolean(
    currentSession &&
    currentSession.role === "warden" &&
    els.appWorkspace &&
    els.appWorkspace.classList.contains("active") &&
    activeTab &&
    activeTab.dataset.tab === "warden"
  );

  [
    document.querySelector("#releaseNotesButton")
  ].filter(Boolean).forEach((button) => {
    button.hidden = !isWardenScreen;
    button.style.display = isWardenScreen ? "" : "none";
  });
}

function setupFooterActionsVisibilityV166() {
  document.addEventListener("click", () => {
    window.setTimeout(updateFooterActionsVisibility, 0);
  }, true);
  updateFooterActionsVisibility();
}

function setupSemesterRequestV160() {
  ensureSemesterOptionV160();
  ensureSemesterLeaveDateFieldV160();
  updateSemesterFieldsV160();
  setupStudentSubmitStateHandlersV161();
  setupSemesterUiRepairV162();

  if (els.requestTypeSelect) {
    els.requestTypeSelect.addEventListener("change", handleRequestTypeChangeV164, true);
    els.requestTypeSelect.addEventListener("change", () => {
      window.setTimeout(() => {
        updateRequestTypeFields();
        updateStudentSubmitState();
      }, 0);
      updateRequestTypeFields();
      updateStudentSubmitState();
    });
  }

  if (els.requestForm && els.requestForm.dataset.semesterHandlerV160 !== "1") {
    els.requestForm.dataset.semesterHandlerV160 = "1";
    els.requestForm.addEventListener("submit", submitSemesterRequestV160, true);
  }
}

function handleRequestTypeChangeV164(event) {
  if (event) {
    event.stopImmediatePropagation();
  }

  updateRequestTypeFields();
  updateStudentSubmitState();
  if (els.studentMessage) {
    els.studentMessage.textContent = "";
  }
}

function setupSemesterUiRepairV162() {
  if (!els.requestForm || els.requestForm.dataset.semesterUiRepairV162 === "1") {
    return;
  }

  els.requestForm.dataset.semesterUiRepairV162 = "1";
  els.requestForm.addEventListener("input", () => {
    updateSemesterFieldsV160();
    updateStudentSubmitState();
  });
  els.requestForm.addEventListener("change", () => {
    updateSemesterFieldsV160();
    updateStudentSubmitState();
  });
}

function setupStudentSubmitStateHandlersV161() {
  if (!els.requestForm || els.requestForm.dataset.submitStateV161 === "1") {
    return;
  }

  els.requestForm.dataset.submitStateV161 = "1";
  els.requestForm.addEventListener("input", updateStudentSubmitState);
  els.requestForm.addEventListener("change", updateStudentSubmitState);
}

function ensureSemesterOptionV160() {
  if (!els.requestTypeSelect || els.requestTypeSelect.querySelector(`option[value="${REQUEST_TYPE.semester}"]`)) {
    return;
  }

  const option = document.createElement("option");
  option.value = REQUEST_TYPE.semester;
  option.textContent = "Cuti Semester";
  els.requestTypeSelect.appendChild(option);
}

function ensureSemesterLeaveDateFieldV160() {
  if (els.leaveDateInput || !els.overnightFields || !els.returnDateInput) {
    return;
  }

  const label = document.createElement("label");
  label.setAttribute("for", "leaveDateInput");
  label.dataset.semesterOnly = "1";
  label.textContent = "Tarikh Keluar";
  const input = document.createElement("input");
  input.id = "leaveDateInput";
  input.type = "date";
  input.dataset.semesterOnly = "1";
  els.overnightFields.insertBefore(label, els.returnDateInput.previousElementSibling || els.returnDateInput);
  els.overnightFields.insertBefore(input, els.returnDateInput.previousElementSibling || els.returnDateInput);
  els.leaveDateInput = input;
}

function updateLegacyRequestTypeFieldsV164() {
  const requestType = els.requestTypeSelect ? els.requestTypeSelect.value : "";
  const isNormal = requestType === REQUEST_TYPE.normal;
  const isWeekend = requestType === REQUEST_TYPE.weekend;
  const isEmergency = requestType === REQUEST_TYPE.emergency;
  const isOvernight = requestType === REQUEST_TYPE.overnight;
  const isSemester = requestType === REQUEST_TYPE.semester;
  const purposeLabel = els.purposeInput ? document.querySelector(`label[for="${els.purposeInput.id}"]`) : null;
  const locationLabel = els.locationInput ? document.querySelector(`label[for="${els.locationInput.id}"]`) : null;
  applyStudentDateSectionLabelsV240(requestType);

  setSectionVisibleV164(
  els.overnightFields,
  isWeekend || isOvernight || isSemester
);

setSectionVisibleV164(
  els.emergencyFields,
  isEmergency || isOvernight || isSemester
);

setFieldAndLabelHiddenV160(
  els.leaveDateInput,
  !(isWeekend || isSemester)
);

setFieldAndLabelHiddenV160(
  els.returnDateInput,
  !(isOvernight || isSemester)
);

setFieldAndLabelHiddenV160(
  els.expectedReturnTimeInput,
  !(isWeekend || isOvernight || isSemester)
);
  setFieldAndLabelHiddenV160(els.emergencyReasonInput, !isEmergency);
  setFieldAndLabelHiddenV160(els.guardianPhoneInput, !(isEmergency || isOvernight || isSemester));
  setFieldAndLabelHiddenV160(els.guardianRelationSelect, !(isEmergency || isOvernight || isSemester));
  setFieldAndLabelHiddenV160(els.emergencyNoteInput, !(isEmergency || isSemester));

const emergencyTitle = els.emergencyFields
  ? els.emergencyFields.querySelector("h3")
  : null;

if (els.leaveDateInput) {
  els.leaveDateInput.required = false;
}

if (els.expectedReturnTimeInput) {
  els.expectedReturnTimeInput.required = false;
  els.expectedReturnTimeInput.readOnly = false;
}

if (isWeekend) {
  if (purposeLabel) {
    purposeLabel.textContent = "Tujuan Outing";
  }

  if (locationLabel) {
    locationLabel.textContent = "Lokasi Outing";
  }

  setLabelTextV163(
    els.expectedReturnTimeInput,
    "Wajib Pulang Sebelum / Pada"
  );

  if (els.leaveDateInput) {
    els.leaveDateInput.required = true;
  }

  if (els.returnDateInput) {
    els.returnDateInput.required = false;
    els.returnDateInput.value = els.leaveDateInput
      ? els.leaveDateInput.value
      : "";
  }

  if (els.expectedReturnTimeInput) {
    els.expectedReturnTimeInput.required = true;
    els.expectedReturnTimeInput.value = "22:00";
    els.expectedReturnTimeInput.readOnly = true;
  }

  if (els.locationInput) {
    els.locationInput.placeholder = "Contoh: Pekan Merlimau";
  }

  return;
}

if (isSemester) {
    if (emergencyTitle) emergencyTitle.textContent = "Maklumat Waris / Cuti Semester";
    if (purposeLabel) purposeLabel.textContent = "Tujuan Cuti Semester";
    if (locationLabel) locationLabel.textContent = "Alamat / Destinasi Semasa Cuti";
    setLabelTextV163(els.returnDateInput, "Tarikh Pulang Ke Asrama");
    setLabelTextV163(els.expectedReturnTimeInput, "Masa Dijangka Pulang Ke Asrama");
    setLabelTextV163(els.guardianPhoneInput, "Telefon Waris");
    setLabelTextV163(els.guardianRelationSelect, "Hubungan Waris");
    setLabelTextV163(els.emergencyNoteInput, "Catatan");
    if (els.purposeInput && !els.purposeInput.value.trim()) {
      els.purposeInput.value = "Cuti Semester";
    }
    if (els.locationInput) {
      els.locationInput.placeholder = "Alamat / destinasi semasa cuti";
    }
    if (els.guardianPhoneInput) {
      els.guardianPhoneInput.placeholder = "No. telefon waris semasa cuti";
    }
    if (els.emergencyNoteInput) {
      els.emergencyNoteInput.placeholder = "Catatan cuti jika ada";
    }
    return;
  }

  if (isOvernight) {
    if (emergencyTitle) emergencyTitle.textContent = "Maklumat Waris";
    if (purposeLabel) purposeLabel.textContent = "Tujuan Pulang Bermalam";
    if (locationLabel) locationLabel.textContent = "Alamat / Destinasi Bermalam";
    setLabelTextV163(els.returnDateInput, "Tarikh Pulang Ke Asrama");
    setLabelTextV163(els.expectedReturnTimeInput, "Masa Dijangka Pulang Ke Asrama");
    setLabelTextV163(els.guardianPhoneInput, "Telefon Waris");
    setLabelTextV163(els.guardianRelationSelect, "Hubungan Waris");
    if (els.locationInput) {
      els.locationInput.placeholder = "Alamat / destinasi bermalam";
    }
    return;
  }

  if (isEmergency) {
    if (emergencyTitle) emergencyTitle.textContent = "Maklumat Kecemasan";
    if (purposeLabel) purposeLabel.textContent = "Tujuan Outing";
    if (locationLabel) locationLabel.textContent = "Lokasi Outing";
    setLabelTextV163(els.guardianPhoneInput, "No. Telefon Waris / Penjaga");
    setLabelTextV163(els.guardianRelationSelect, "Hubungan Waris");
    setLabelTextV163(els.emergencyNoteInput, "Catatan Kecemasan");
    if (els.locationInput) {
      els.locationInput.placeholder = "Contoh: Pekan Merlimau";
    }
    return;
  }

  if (isNormal || !requestType) {
    if (emergencyTitle) emergencyTitle.textContent = "Maklumat Kecemasan";
  }
  if (purposeLabel) purposeLabel.textContent = "Tujuan Outing";
  if (locationLabel) locationLabel.textContent = "Lokasi Outing";
  setLabelTextV163(els.guardianPhoneInput, "No. Telefon Waris / Penjaga");
  setLabelTextV163(els.guardianRelationSelect, "Hubungan Waris");
  setLabelTextV163(els.emergencyNoteInput, "Catatan Kecemasan");
  if (els.locationInput) {
    els.locationInput.placeholder = "Contoh: Pekan Merlimau";
  }
}

function updateRequestTypeFields() {
  updateLegacyRequestTypeFieldsV164();
  const config = getSelectedStudentOutingTypeConfigV200();
  applyStudentOutingTypeConfigV200(config);
  updateStudentApplicationDateWindowNoticeV240(config);
}

function updateSemesterFieldsV160() {
  updateRequestTypeFields();
}

function setSectionVisibleV164(section, visible) {
  if (!section) {
    return;
  }

  section.hidden = !visible;
  section.style.display = visible ? "grid" : "none";
  section.classList.toggle("active", visible);
  if (visible) {
    section.classList.remove("hidden", "is-hidden", "d-none");
  }
}

function setLabelTextV163(field, text) {
  if (!field || !text) {
    return;
  }

  const label = document.querySelector(`label[for="${field.id}"]`);
  if (label) {
    label.textContent = text;
  }
}

function setFieldAndLabelHiddenV160(field, hidden) {
  if (!field) {
    return;
  }
  field.hidden = hidden;
  field.style.display = hidden ? "none" : "";
  const label = document.querySelector(`label[for="${field.id}"]`);
  if (label) {
    label.hidden = hidden;
    label.style.display = hidden ? "none" : "";
  }
}

async function submitSemesterRequestV160(event) {
  if (!els.requestTypeSelect || els.requestTypeSelect.value !== REQUEST_TYPE.semester) {
    return;
  }

  event.preventDefault();
  event.stopImmediatePropagation();

  if (studentRequestSubmissionInFlight) {
    return;
  }

  const message = validateSemesterRequestV160();
  if (message) {
    if (els.studentMessage) els.studentMessage.textContent = message;
    showError(message, "Permohonan Tidak Lengkap");
    return;
  }

  const student = getCurrentStudentV160();
  if (!student) {
    showError("Sesi pelajar tidak sah. Sila log masuk semula.", "Sesi Tamat");
    return;
  }

  setStudentRequestSubmitting(true, "Menghantar permohonan Cuti Semester...");

  try {
    const payload = buildSemesterPayloadV160(student);
    let savedRecord;
    if (isLiveMode) {
      savedRecord = await apiPost("submitRequest", payload);
      await loadTodayRecords();
    } else {
      savedRecord = createMockSemesterRecordV160(payload);
      outingRecords.unshift(savedRecord);
    }

    if (typeof render === "function") {
      render();
    }
    if (els.requestForm) {
      els.requestForm.reset();
      if (typeof window !== "undefined" && window.ituLocationPin) window.ituLocationPin.reset();
    }
    if (els.studentMessage) els.studentMessage.textContent = "Permohonan Cuti Semester berjaya dihantar.";
    showSuccess("Permohonan Cuti Semester berjaya dihantar.", "Permohonan Dihantar");
    return savedRecord;
  } catch (error) {
    console.error("Permohonan Cuti Semester gagal.", error);
    const errorMessage = error.message || "Permohonan Cuti Semester gagal dihantar.";
    if (els.studentMessage) els.studentMessage.textContent = errorMessage;
    showError(errorMessage, "Permohonan Gagal");
  } finally {
    setStudentRequestSubmitting(false);
    updateSemesterFieldsV160();
  }
}

function validateSemesterRequestV160() {
  const leaveDate = els.leaveDateInput ? els.leaveDateInput.value : "";
  const returnDate = els.returnDateInput ? els.returnDateInput.value : "";
  const returnTime = els.expectedReturnTimeInput ? els.expectedReturnTimeInput.value : "";
  const location = els.locationInput ? els.locationInput.value.trim() : "";
  const guardianPhone = els.guardianPhoneInput ? els.guardianPhoneInput.value.trim() : "";
  const guardianRelation = els.guardianRelationSelect ? els.guardianRelationSelect.value.trim() : "";

  const config = getSelectedStudentOutingTypeConfigV200();
  const configMessage = config ? validateStudentOutingTypeConfigV200(config) : "";
  if (configMessage) return configMessage;
  const specialRequestMessage = typeof validateSpecialRequestV251 === "function" ? validateSpecialRequestV251() : "";
  if (specialRequestMessage) return specialRequestMessage;
  if (!config && !returnDate) return "Tarikh Pulang Ke Asrama diperlukan.";
  if (!config && !returnTime) return "Masa Dijangka Pulang Ke Asrama diperlukan.";
  if (leaveDate && returnDate < leaveDate) return "Tarikh Pulang Ke Asrama tidak boleh lebih awal daripada tarikh keluar.";
  if (!config && !location) return "Alamat / destinasi semasa cuti diperlukan.";
  if (!config && !guardianPhone) return "Telefon waris diperlukan.";
  if (!config && !guardianRelation) return "Hubungan waris diperlukan.";
  return "";
}

function getCurrentStudentV160() {
  return currentSession && currentSession.role === "student" ? currentSession.user : null;
}

function buildSemesterPayloadV160(student) {
  const leaveDate = els.leaveDateInput.value;
  return {
    student_id: student.student_id || student.id || "",
    no_matrik: student.no_matrik || student.matric || "",
    jenis_permohonan: REQUEST_TYPE.semester,
    tarikh: leaveDate,
    hari: getDayNameFromDateKeyV160(leaveDate),
    tujuan: (els.purposeInput && els.purposeInput.value.trim()) || "Cuti Semester",
    lokasi: els.locationInput ? els.locationInput.value.trim() : "",
    jenis_kenderaan: els.vehicleTypeSelect ? els.vehicleTypeSelect.value : "",
    butiran_kenderaan: els.vehicleDetailInput ? els.vehicleDetailInput.value.trim() : "",
    telefon_waris: els.guardianPhoneInput ? els.guardianPhoneInput.value.trim() : "",
    hubungan_waris: els.guardianRelationSelect ? els.guardianRelationSelect.value : "",
    catatan: els.emergencyNoteInput ? els.emergencyNoteInput.value.trim() : "",
    tarikh_balik: els.returnDateInput ? els.returnDateInput.value : "",
    hari_balik: getDayNameFromDateKeyV160(els.returnDateInput ? els.returnDateInput.value : ""),
    masa_balik_dijangka: els.expectedReturnTimeInput ? els.expectedReturnTimeInput.value : "",
    masa_keluar_dirancang: els.plannedDepartureTimeInput && !els.plannedDepartureTimeInput.disabled
      ? els.plannedDepartureTimeInput.value
      : "",
    ...(typeof readSpecialRequestV251 === "function" ? readSpecialRequestV251() : {})
  };
}

function createMockSemesterRecordV160(payload) {
  const student = getCurrentStudentV160() || {};
  const now = new Date();
  const requestId = `MOCK-${Date.now()}-${nextRequestNumber++}`;
  return {
    ...payload,
    id: requestId,
    request_id: requestId,
    studentName: student.name || student.nama || "",
    nama: student.name || student.nama || "",
    className: student.className || student.kelas || "",
    kelas: student.className || student.kelas || "",
    requestedAt: now.toISOString(),
    masa_mohon: now.toISOString(),
    status: STATUS.pending,
    masa_keluar: "",
    masa_masuk: "",
    lewat: ""
  };
}

function getDayNameFromDateKeyV160(dateKey) {
  if (!dateKey) return "";
  const date = new Date(`${dateKey}T00:00:00+08:00`);
  if (isNaN(date.getTime())) return "";
  const days = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
  return days[date.getDay()];
}

function formatDisplayDateV160(value) {
  const date = parseFlexibleDate(value);
  if (!date) return value || "-";
  const parts = getKualaLumpurParts(date);
  return `${parts.day}/${parts.month}/${parts.year}`;
}

function formatDisplayTimeV165(value) {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  return normalizeTimeOnlyValue(value) || "-";
}

function formatExpectedReturnV160(record) {
  const dateText = formatDisplayDateV160(record.tarikh_balik);
  const timeText = formatDisplayTimeV165(record.masa_balik_dijangka);
  return dateText === "-" && timeText === "-" ? "-" : `${dateText} ${timeText}`;
}

function isHostelReturnLateV160(record) {
  if (!record || (record.jenis_permohonan !== REQUEST_TYPE.overnight && record.jenis_permohonan !== REQUEST_TYPE.semester)) {
    return false;
  }

  const returnDate = normalizeRecordDateKeyV15(record.tarikh_balik);
  const returnTime = formatDisplayTimeV165(record.masa_balik_dijangka);
  if (!returnDate || !/^\d{2}:\d{2}$/.test(returnTime)) {
    return false;
  }

  const expected = new Date(`${returnDate}T${returnTime}:00+08:00`);
  return !isNaN(expected.getTime()) && Date.now() > expected.getTime() && !record.masa_masuk && !record.returnedAt;
}

function isStudentOutingTypeConfigReadyV200(config) {
  if (!config) return false;
  const requiredFields = [
    [config.require_leave_date, els.leaveDateInput],
    [config.require_return_date && !config.same_day_only, els.returnDateInput],
    [config.require_return_time, els.expectedReturnTimeInput],
    [config.require_departure_time, els.plannedDepartureTimeInput],
    [config.require_guardian_phone, els.guardianPhoneInput],
    [config.require_guardian_relation, els.guardianRelationSelect],
    [config.require_emergency_reason, els.emergencyReasonInput],
    [config.require_purpose, els.purposeInput],
    [config.require_location, els.locationInput],
    [config.require_vehicle, els.vehicleTypeSelect]
  ];
  const fieldsReady = requiredFields.every(([required, field]) => (
    required !== true || Boolean(field && String(field.value || "").trim())
  ));
  if (!fieldsReady) return false;
  if (isLocationPinTypeV248(config.type_code) && typeof window !== "undefined" && window.ituLocationPin && !getStudentLocationPinV248()) return false;
  if (config.require_leave_date === true && config.allowed_days && els.leaveDateInput && els.leaveDateInput.value) {
    const allowedDays = String(config.allowed_days).split(",").map((day) => day.trim().toUpperCase());
    const selectedDay = getDayNameFromDateKeyV160(els.leaveDateInput.value).toUpperCase();
    if (allowedDays.length && !allowedDays.includes(selectedDay)) return false;
  }
  return true;
}

// Elak tersilap AM/PM: masa keluar tidak boleh sebelum had jenis outing atau sudah berlalu hari ini.
function plannedDepartureProblemV252(config, now) {
  if (!config || config.require_departure_time !== true || !els.plannedDepartureTimeInput) return "";
  const planned = String(els.plannedDepartureTimeInput.value || "").trim();
  if (!/^\d{2}:\d{2}$/.test(planned)) return "";
  const earliest = String(config.earliest_departure_time || "").trim();
  if (earliest && planned < earliest) {
    return `Masa dirancang keluar paling awal ialah ${formatExpectedReturnTime(earliest)}. Semak pilihan AM/PM.`;
  }
  const leaveDate = els.leaveDateInput && !els.leaveDateInput.disabled ? els.leaveDateInput.value : "";
  const current = now || new Date();
  const target = new Date(`${leaveDate}T${planned}:00+08:00`);
  if (leaveDate && target.getTime() < current.getTime() - 15 * 60 * 1000) {
    return "Masa dirancang keluar telah berlalu. Semak pilihan AM/PM.";
  }
  return "";
}

function validateStudentOutingTypeConfigV200(config) {
  if (isStudentOutingTypeConfigReadyV200(config)) {
    return typeof plannedDepartureProblemV252 === "function" ? plannedDepartureProblemV252(config) : "";
  }
  return "Sila lengkapkan semua maklumat wajib untuk jenis outing yang dipilih.";
}

function updateStudentSubmitState() {
  try {
    if (!els || !els.requestForm) {
      return;
    }

    const submitButton = els.requestForm.querySelector('button[type="submit"]');
    if (!submitButton) {
      return;
    }

    if (studentRequestSubmissionInFlight) {
      submitButton.disabled = true;
      return;
    }

    const hasStudentSession = Boolean(currentSession && currentSession.role === "student" && currentSession.user);
    const requestType = els.requestTypeSelect ? els.requestTypeSelect.value : "";
    updateRequestTypeFields();

    if (!hasStudentSession || !requestType) {
      submitButton.disabled = true;
      return;
    }

    const selectedConfig = getSelectedStudentOutingTypeConfigV200();
    if (selectedConfig) {
      submitButton.disabled = !isStudentOutingTypeConfigReadyV200(selectedConfig);
      return;
    }

    const purpose = els.purposeInput ? els.purposeInput.value.trim() : "";
    const location = els.locationInput ? els.locationInput.value.trim() : "";
    const vehicleType = els.vehicleTypeSelect ? els.vehicleTypeSelect.value : "";
    let isReady = Boolean(purpose && location && vehicleType);

    if (requestType === REQUEST_TYPE.emergency) {
      const emergencyReason = els.emergencyReasonInput
      ? els.emergencyReasonInput.value.trim()
      : "";

      isReady = isReady && Boolean(emergencyReason);
    }

    if (requestType === REQUEST_TYPE.weekend) {
  const leaveDate = els.leaveDateInput
    ? els.leaveDateInput.value
    : "";

  const selectedDate = leaveDate
    ? new Date(`${leaveDate}T12:00:00`)
    : null;

  const selectedDay = selectedDate
    ? selectedDate.getDay()
    : -1;

  const isWeekendDate = selectedDay === 0 || selectedDay === 6;

  isReady = isReady && Boolean(leaveDate && isWeekendDate);
}

    if (requestType === REQUEST_TYPE.overnight) {
      const returnDate = els.returnDateInput ? els.returnDateInput.value : "";
      const returnTime = els.expectedReturnTimeInput ? els.expectedReturnTimeInput.value : "";
      const guardianPhone = els.guardianPhoneInput ? els.guardianPhoneInput.value.trim() : "";
      const guardianRelation = els.guardianRelationSelect ? els.guardianRelationSelect.value.trim() : "";
      isReady = isReady && Boolean(returnDate && returnTime && guardianPhone && guardianRelation);
    }

    if (requestType === REQUEST_TYPE.semester) {
      const semesterState = getSemesterSubmitStateV162();
      isReady = semesterState.ready;
      if (!isReady) {
        console.warn("Cuti Semester submit disabled.", {
          requestType,
          missing: semesterState.missing,
          reason: semesterState.message
        });
      }
    }

    submitButton.disabled = !isReady;
  } catch (error) {
    console.warn("Status butang hantar pelajar tidak dapat dikemas kini.", error);
  }
}

function getSemesterSubmitStateV162() {
  const purpose = els.purposeInput ? els.purposeInput.value.trim() : "";
  const location = els.locationInput ? els.locationInput.value.trim() : "";
  const guardianPhone = els.guardianPhoneInput ? els.guardianPhoneInput.value.trim() : "";
  const guardianRelation = els.guardianRelationSelect ? els.guardianRelationSelect.value.trim() : "";
  const returnDate = els.returnDateInput ? els.returnDateInput.value : "";
  const returnTime = els.expectedReturnTimeInput ? els.expectedReturnTimeInput.value : "";
  const leaveDate = els.leaveDateInput ? els.leaveDateInput.value : "";
  const missing = [];

  if (!purpose) missing.push("tujuan");
  if (!location) missing.push("lokasi");
  if (!guardianPhone) missing.push("telefon_waris");
  if (!guardianRelation) missing.push("hubungan_waris");
  if (!returnDate) missing.push("tarikh_balik");
  if (!returnTime) missing.push("masa_balik_dijangka");
  if (leaveDate && returnDate && returnDate < leaveDate) missing.push("tarikh_balik_sebelum_tarikh_keluar");

  return {
    ready: missing.length === 0,
    missing,
    message: missing.length ? `Medan belum lengkap: ${missing.join(", ")}` : ""
  };
}

function resolveCurrentStudentSessionV161() {
  const candidates = [
    currentSession && currentSession.student,
    currentSession && currentSession.user,
    typeof currentStudent !== "undefined" ? currentStudent : null,
    typeof selectedStudent !== "undefined" ? selectedStudent : null
  ];

  const sessionStudent = candidates.find((candidate) => candidate && typeof candidate === "object") || null;
  const noMatrik = sessionStudent && (sessionStudent.no_matrik || sessionStudent.matric)
    ? (sessionStudent.no_matrik || sessionStudent.matric)
    : (currentSession && currentSession.no_matrik) || "";

  if (!sessionStudent && !noMatrik) {
    return null;
  }

  return {
    ...(sessionStudent || {}),
    id: (sessionStudent && (sessionStudent.id || sessionStudent.student_id)) || (currentSession && currentSession.student_id) || "",
    student_id: (sessionStudent && (sessionStudent.student_id || sessionStudent.id)) || (currentSession && currentSession.student_id) || "",
    name: (sessionStudent && (sessionStudent.name || sessionStudent.nama)) || (currentSession && currentSession.name) || "",
    nama: (sessionStudent && (sessionStudent.nama || sessionStudent.name)) || (currentSession && currentSession.nama) || "",
    no_matrik: noMatrik
  };
}

function isRecordForStudentV161(record, student) {
  if (!record || !student) {
    return false;
  }

  const recordMatric = String(record.no_matrik || record.matric || "").trim().toLowerCase();
  const studentMatric = String(student.no_matrik || student.matric || "").trim().toLowerCase();
  const recordId = String(record.student_id || record.studentId || "").trim().toLowerCase();
  const studentId = String(student.student_id || student.id || "").trim().toLowerCase();
  const recordName = String(record.nama || record.studentName || record.name || "").trim().toLowerCase();
  const studentName = String(student.nama || student.name || "").trim().toLowerCase();

  return Boolean(
    (recordMatric && studentMatric && recordMatric === studentMatric) ||
    (recordId && studentId && recordId === studentId) ||
    (recordName && studentName && recordName === studentName)
  );
}

function getStudentRecordsV161(student) {
  if (!Array.isArray(outingRecords) || !student) {
    return [];
  }

  return outingRecords.filter((record) => isRecordForStudentV161(record, student));
}

function ensureStudentRefreshEmptyStateV161(student) {
  if (!els.studentRecordsList) {
    return;
  }

  const records = getStudentRecordsV161(student);
  if (records.length > 0 || els.studentRecordsList.children.length > 0) {
    return;
  }

  els.studentRecordsList.innerHTML = emptyState("Tiada permohonan aktif.");
}

function updateStudentLastUpdatedV161() {
  studentLastUpdatedAt = new Date();
  if (els.studentLastUpdated) {
    const timeText = typeof formatTime === "function"
      ? formatTime(studentLastUpdatedAt)
      : studentLastUpdatedAt.toLocaleTimeString("ms-MY", { hour: "2-digit", minute: "2-digit" });
    els.studentLastUpdated.textContent = `Dikemaskini ${timeText}`;
  }
}

async function safeRefreshStudentRecordsV161(source) {
  const student = resolveCurrentStudentSessionV161();
  if (!student) {
    console.warn("Refresh pelajar dibatalkan: sesi pelajar tidak ditemui.", { source, currentSession });
    showSignedInTab("pelajar");
    ensureStudentRefreshEmptyStateV161(null);
    updateStudentLastUpdatedV161();
    return { ok: true, skipped: true };
  }

  showSignedInTab("pelajar");

  try {
    if (els.studentRecordsList) {
      els.studentRecordsList.innerHTML = emptyState("Memuatkan rekod pelajar...");
    }
  } catch (error) {
    console.warn("Refresh pelajar: loading Rekod Saya gagal dipaparkan.", error);
  }

  try {
    console.warn("Refresh pelajar: mula reload rekod.", { source });

    if (typeof loadTodayRecords === "function") {
      await loadTodayRecords();
    } else {
      console.warn("Refresh pelajar: loadTodayRecords tidak tersedia, guna data sedia ada.");
    }

    showSignedInTab("pelajar");

    if (typeof render === "function") {
      render();
    } else if (typeof renderStudent === "function") {
      renderStudent();
    } else {
      console.warn("Refresh pelajar: render/renderStudent tidak tersedia.");
    }

    ensureStudentRefreshEmptyStateV161(student);
    updateStudentLastUpdatedV161();
    updateStudentSubmitState();
    return { ok: true };
  } catch (error) {
    console.error("Refresh pelajar gagal pada langkah reload/render.", { source, error });
    showSignedInTab("pelajar");
    ensureStudentRefreshEmptyStateV161(student);
    updateStudentLastUpdatedV161();
    throw error;
  }
}

refreshActiveStudentSession = async function refreshActiveStudentSessionV161() {
  return safeRefreshStudentRecordsV161("system-refresh");
};

function setupSafeStudentRefreshV161() {
  if (document.body && document.body.dataset.safeStudentRefreshDelegatedV161 !== "1") {
    document.body.dataset.safeStudentRefreshDelegatedV161 = "1";
    document.addEventListener("click", async (event) => {
      const button = event.target && event.target.closest ? event.target.closest("#studentRefreshButton") : null;
      if (!button) {
        return;
      }

      event.preventDefault();
      event.stopImmediatePropagation();
      await runStudentRefreshButtonV161(button, "student-refresh-button");
    }, true);
  }

  const button = els.studentRefreshButton || document.querySelector("#studentRefreshButton");
  if (!button || button.dataset.safeStudentRefreshV161 === "1") {
    return;
  }

  button.dataset.safeStudentRefreshV161 = "1";
  button.addEventListener("click", async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    await runStudentRefreshButtonV161(button, "student-refresh-button");
  }, true);
}

async function runStudentRefreshButtonV161(button, source) {
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "Memuat semula...";
  globalThis.setButtonLoadingVisualV220?.(button, true);

  try {
    await safeRefreshStudentRecordsV161(source);
  } catch (error) {
    showError("Status pelajar gagal dimuat semula. Paparan semasa dikekalkan.", "Refresh Gagal");
  } finally {
    button.disabled = false;
    button.textContent = originalText || "Refresh Status";
    globalThis.setButtonLoadingVisualV220?.(button, false);
  }
}

updateEmergencyFields = function updateEmergencyFieldsRequestTypeBridgeV164() {
  updateRequestTypeFields();
};

updatePulangBermalamFields = function updatePulangBermalamFieldsRequestTypeBridgeV164() {
  updateRequestTypeFields();
};

function setPublicMonitoringPanelActiveV200(isActive) {
  if (isActive && els.roleGrid && typeof els.roleGrid.querySelectorAll === "function") {
    els.roleGrid.querySelectorAll("[data-role-choice]").forEach((button) => {
      const active = button.dataset.roleChoice === "monitor";
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }
  if (els.publicMonitoringPanel) {
    els.publicMonitoringPanel.hidden = !isActive;
    els.publicMonitoringPanel.classList.toggle("active", isActive);
  }
  if (els.monitorNavButton) {
    els.monitorNavButton.classList.toggle("active", isActive);
    els.monitorNavButton.setAttribute("aria-pressed", String(isActive));
  }
}

function deactivatePublicMonitoringPanelV200() {
  if (activeRefreshPage === "monitoring") {
    activeRefreshPage = "access";
  }
  stopMonitoringAutoRefresh();
  setPublicMonitoringPanelActiveV200(false);
}

async function openMonitoringPage(eventOrOptions) {
  const intentional = isIntentionalNavigationV200(eventOrOptions);
  activeRefreshPage = "monitoring";
  hideLoginPanels();
  if (els.adminLoginPanel) {
    els.adminLoginPanel.classList.remove("active");
  }
  if (els.accessScreen) {
    els.accessScreen.classList.remove("hidden");
  }
  if (els.appWorkspace) {
    els.appWorkspace.classList.remove("active");
  }
  setPublicMonitoringPanelActiveV200(true);
  if (intentional) {
    scheduleIntentionalScrollV200(els.publicMonitoringPanel);
  }

  if (!monitoringRefreshIntervalId) {
    monitoringRefreshIntervalId = window.setInterval(() => {
      if (activeRefreshPage === "monitoring" && els.publicMonitoringPanel && !els.publicMonitoringPanel.hidden) {
        refreshMonitoringRecords("auto");
      }
    }, 30000);
  }
  await refreshMonitoringRecords("open");
}

async function loadPublicMonitoringRecords() {
  const records = await apiGet("getTodayRecords");
  return (Array.isArray(records) ? records : []).map(mapPublicMonitoringRecord);
}

async function loadPublicCurrentHostelSummaryV240() {
  return apiGet("getCurrentHostelSummary");
}

async function refreshMonitoringRecords(source) {
  if (monitorIsLoading) {
    return false;
  }

  const button = els.monitorRefreshButton;
  const originalText = button ? button.textContent : "";
  const hasOldData = monitorHasLoadedOnce;

  setMonitorLoadingState(true, !hasOldData);
  if (button) {
    button.disabled = true;
    button.textContent = "Memuat...";
    globalThis.setButtonLoadingVisualV220?.(button, true);
  }

  try {
    const [records, hostelSummary] = await Promise.all([
      loadPublicMonitoringRecords(),
      loadPublicCurrentHostelSummaryV240()
    ]);
    outingRecords = records;
    publicCurrentHostelSummaryV240 = hostelSummary;
    renderMonitoringPageV1612();
    monitorHasLoadedOnce = true;
    updateMonitorLastUpdatedV1612();
    return true;
  } catch (error) {
    console.error("Rekod pemantauan gagal dimuat.", { source, error });
    if (!hasOldData && els.monitorNameList) {
      els.monitorNameList.innerHTML = emptyState("Rekod pemantauan gagal dimuat. Sila tekan Refresh.");
    } else {
      showError("Rekod pemantauan gagal dimuat. Sila tekan Refresh.", "Pemantauan Gagal");
    }
    return false;
  } finally {
    setMonitorLoadingState(false, false);
    if (button) {
      button.disabled = false;
      button.textContent = originalText || "Refresh";
      globalThis.setButtonLoadingVisualV220?.(button, false);
    }
  }
}

function setMonitorLoadingState(isLoading, clearCurrentView) {
  monitorIsLoading = isLoading;
  if (els.monitorLoading) {
    els.monitorLoading.hidden = !isLoading;
  }
  if (els.monitorSummary) {
    els.monitorSummary.classList.toggle("is-loading", isLoading);
    if (clearCurrentView) {
      els.monitorSummary.innerHTML = "";
    }
  }
  if (els.monitorNameList) {
    els.monitorNameList.classList.toggle("is-loading", isLoading);
    if (clearCurrentView) {
      els.monitorNameList.innerHTML = "";
    }
  }
  if (els.publicCurrentHostelKpis) {
    els.publicCurrentHostelKpis.classList.toggle("is-loading", isLoading);
    if (clearCurrentView) els.publicCurrentHostelKpis.innerHTML = "";
  }
  if (els.publicCurrentHostelGroups) {
    els.publicCurrentHostelGroups.classList.toggle("is-loading", isLoading);
    if (clearCurrentView) els.publicCurrentHostelGroups.innerHTML = "";
  }
}

function renderMonitoringPageV1612() {
  const records = Array.isArray(outingRecords) ? outingRecords : [];
  const counts = getMonitorCountsV1612(records);

  if (els.monitorSummary) {
    els.monitorSummary.innerHTML = [
      monitorSummaryCardV1612("Menunggu Kelulusan", counts.pending, "status-pulse-yellow"),
      monitorSummaryCardV1612("Diluluskan", counts.approved, "status-pulse-green"),
      monitorSummaryCardV1612("Sedang Keluar", counts.out, "monitor-out-card", "🚶"),
      monitorSummaryCardV1612("Sudah Pulang", counts.returned, ""),
      monitorSummaryCardV1612("Lewat", counts.late, "status-pulse-red"),
      monitorSummaryCardV1612("Belum Masuk", counts.notReturned, ""),
      monitorSummaryCardV1612("Kecemasan", counts.emergency, "")
    ].join("");
    animateRollingNumbers(els.monitorSummary, "public-monitoring");
  }
  renderPublicCurrentHostelSummaryV240(publicCurrentHostelSummaryV240);
  renderMonitorNameListV1613(records);
}

function publicMonitorStudentLabel(record) {
  const name = record && String(record.nama || "").trim();
  return name || "Pelajar";
}

function renderMonitorNameListV1613(records) {
  if (!els.monitorNameList) {
    return;
  }

  const nameRecords = records.filter(isMonitorNameListRecordV1613);
  if (!nameRecords.length) {
    els.monitorNameList.innerHTML = emptyState("Tiada status semasa.");
    return;
  }

  const rows = nameRecords.map((record, index) => {
    const statusDisplay = getContextualStatusDisplay(record);
    const iconClass = getMonitorNameIconClassV1613(record);
    const name = publicMonitorStudentLabel(record);
    const className = record.className || record.kelas || "-";
    const typeLabel = requestChecklistTypeLabel(record);
    return `
      <div class="monitor-name-row">
        <span class="monitor-name-icon ${iconClass}" aria-hidden="true">${statusDisplay.icon}</span>
        <span class="monitor-name-number">${index + 1}.</span>
        <div class="monitor-name-details">
          <strong>${escapeHtml(name)}</strong>
          <span class="monitor-name-meta">${escapeHtml(className)} · ${escapeHtml(typeLabel)}</span>
          <span class="badge badge-${statusDisplay.key} monitor-name-status">${escapeHtml(statusDisplay.label)}</span>
        </div>
      </div>
    `;
  }).join("");

  els.monitorNameList.innerHTML = `
    <div class="monitor-name-copy">
      <strong>SENARAI STATUS PERMOHONAN eOUTING</strong>
      <div class="monitor-name-rows">${rows}</div>
    </div>
  `;
}

function isMonitorNameListRecordV1613(record) {
  return Boolean(record && (
    record.status === STATUS.pending ||
    record.status === STATUS.approved ||
    record.status === STATUS.out ||
    record.status === STATUS.returned
  ));
}

function getMonitorNameIconClassV1613(record) {
  if (!record) return "";
  if (record.status === STATUS.pending) return "status-icon-pending";
  if (record.status === STATUS.approved) return "status-icon-approved";
  if (record.status === STATUS.out) return "status-icon-out";
  if (record.status === STATUS.returned) return "status-icon-returned";
  return "";
}

function getMonitorCountsV1612(records) {
  return records.reduce((acc, record) => {
    if (record.status === STATUS.pending) acc.pending += 1;
    if (record.status === STATUS.approved) acc.approved += 1;
    if (record.status === STATUS.out) acc.out += 1;
    if (record.status === STATUS.returned) acc.returned += 1;
    if (record.jenis_permohonan === REQUEST_TYPE.emergency) acc.emergency += 1;
    if (isMonitorLateRecordV1612(record)) acc.late += 1;
    if (record.belum_masuk === true || (record.status === STATUS.out && !record.masa_masuk && !record.returnedAt)) acc.notReturned += 1;
    return acc;
  }, {
    pending: 0,
    approved: 0,
    out: 0,
    returned: 0,
    late: 0,
    notReturned: 0,
    emergency: 0
  });
}

function monitorSummaryCardV1612(label, count, className, icon) {
  const activeClass = count > 0 ? "is-active-count is-live" : "";
  const iconHtml = icon ? `<span class="live-walk-icon" aria-hidden="true">${icon}</span>` : "";
  return `
    <article class="summary-card monitor-status-card ${className || ""} ${activeClass}">
      <span>${iconHtml}${escapeHtml(label)}</span>
      <strong data-rolling-number="${Number(count || 0)}" data-rolling-key="${escapeHtml(label)}">${Number(count || 0)}</strong>
    </article>
  `;
}

function monitorRecordCardV1612(record) {
  const status = semesterChecklistStatus(record);
  const typeLabel = requestChecklistTypeLabel(record);
  const studentName = publicMonitorStudentLabel(record);
  const className = record.className || record.kelas || "-";
  return `
    <article class="record-card monitor-record-card">
      <div class="record-top">
        <div>
          <h3>${escapeHtml(studentName)}</h3>
          <p class="record-meta">${escapeHtml(className)} · ${escapeHtml(typeLabel)}</p>
        </div>
        <div class="badge-stack">
          <span class="badge badge-${status.key}">${status.icon} ${escapeHtml(status.label)}</span>
        </div>
      </div>
    </article>
  `;
}

function isMonitorLateRecordV1612(record) {
  return Boolean(record && (
    record.lewat === true ||
    String(record.lewat || "").trim().toLowerCase() === "ya" ||
    String(record.lewatText || "").trim().toLowerCase() === "ya" ||
    isHostelReturnLateV160(record)
  ));
}

function updateMonitorLastUpdatedV1612() {
  monitorLastUpdatedAt = new Date();
  if (!els.monitorLastUpdated) {
    return;
  }
  const timeText = typeof formatTime === "function"
    ? formatTime(monitorLastUpdatedAt)
    : monitorLastUpdatedAt.toLocaleTimeString("ms-MY", { hour: "2-digit", minute: "2-digit" });
  els.monitorLastUpdated.textContent = `Dikemaskini ${timeText}`;
}

function clearStaffLoginSuccessFeedback() {
  if (toastTimerId) {
    clearTimeout(toastTimerId);
    toastTimerId = null;
  }
  document.querySelectorAll(".toast-card").forEach((toast) => toast.remove());
  if (els.wardenLoginMessage) els.wardenLoginMessage.textContent = "";
  if (els.guardLoginMessage) els.guardLoginMessage.textContent = "";
}

function ensureWardenRefreshControls() {
  if (!els.wardenList) {
    return;
  }

  const wardenPanel = document.querySelector("#warden");
  if (!wardenPanel) {
    return;
  }

  if (!els.wardenRefreshPanel) {
    const panel = document.createElement("div");
    panel.className = "warden-operational-controls";
    panel.id = "wardenRefreshPanel";
    panel.setAttribute("aria-label", "Kawalan permohonan Warden");
    panel.innerHTML = `
      <button class="secondary-action warden-refresh-button" id="wardenRefreshButton" type="button">Refresh Permohonan</button>
      <small id="wardenLastUpdated" aria-live="polite"></small>
      <div class="warden-loading" id="wardenLoading" hidden>Memuatkan permohonan warden...</div>
      <div class="warden-reload-action" id="wardenReloadAction"></div>
    `;

    wardenPanel.insertBefore(panel, wardenPanel.firstChild);

    els.wardenRefreshPanel = panel;
    els.wardenRefreshButton = panel.querySelector("#wardenRefreshButton");
    els.wardenLastUpdated = panel.querySelector("#wardenLastUpdated");
    els.wardenLoading = panel.querySelector("#wardenLoading");
    els.wardenReloadAction = panel.querySelector("#wardenReloadAction");
  }

  if (els.wardenRefreshButton && els.wardenRefreshButton.dataset.ready !== "1") {
    els.wardenRefreshButton.dataset.ready = "1";
    els.wardenRefreshButton.addEventListener("click", () => refreshWardenRecords("button"));
  }
}

async function refreshWardenRecords(source) {
  if (!currentSession || currentSession.role !== "warden") {
    return;
  }
  if (isWardenLoading) return false;

  ensureWardenRefreshControls();
  const button = els.wardenRefreshButton;
  const originalText = button ? button.textContent : "";
  const hasOldData = Array.isArray(outingRecords) && outingRecords.length > 0;
  const shouldShowToast = source === "button";

  setWardenLoadingState(true, !hasOldData);
  if (button) {
    button.disabled = true;
    button.textContent = "Memuat...";
    globalThis.setButtonLoadingVisualV220?.(button, true);
  }

  try {
    await loadWardenRecordsOnly();
    wardenHasLoadedOnce = true;
    if (typeof render === "function") {
      render();
    } else if (typeof renderWarden === "function") {
      renderWarden();
    }
    updateWardenLastUpdated();
  } catch (error) {
    console.error("Permohonan warden gagal dimuat.", { source, error });
    if (hasOldData) {
      if (typeof render === "function") {
        render();
      } else if (typeof renderWarden === "function") {
        renderWarden();
      }
      if (shouldShowToast) {
        showError("Permohonan warden gagal dimuat. Sila cuba Refresh Permohonan.", "Refresh Permohonan");
      }
    } else {
      if (typeof ensureWardenSemesterChecklist === "function") {
        ensureWardenSemesterChecklist();
      }
      if (els.wardenList) {
        els.wardenList.innerHTML = emptyState("Permohonan warden gagal dimuat. Sila cuba Refresh Permohonan.");
      }
      if (els.wardenApprovedList) {
        els.wardenApprovedList.innerHTML = emptyState("Permohonan warden gagal dimuat. Sila cuba Refresh Permohonan.");
      }
      if (els.wardenDepartureConfirmationList) {
        els.wardenDepartureConfirmationList.innerHTML = emptyState("Permohonan warden gagal dimuat. Sila cuba Refresh Permohonan.");
      }
      if (els.wardenSemesterList) {
        els.wardenSemesterList.innerHTML = emptyState("Permohonan warden gagal dimuat. Sila cuba Refresh Permohonan.");
      }
    }
  } finally {
    setWardenLoadingState(false, false);
    if (button) {
      button.disabled = false;
      button.textContent = originalText || "Refresh Permohonan";
      globalThis.setButtonLoadingVisualV220?.(button, false);
    }
  }
}

async function loadWardenRecordsOnly() {
  if (!isLiveMode) {
    return;
  }

  const [, roster] = await Promise.all([
    loadWardenOperationalRecordsOnlyPerf01(),
    apiPost("getCurrentHostelRoster", buildCurrentHostelRosterAccessPayloadV240())
  ]);
  staffCurrentHostelRosterV240 = roster;
}

async function loadWardenOperationalRecordsOnlyPerf01() {
  if (!isLiveMode) return;
  const loadGeneration = wardenMutationGenerationPerf01;
  const records = await fetchWardenOperationalRecordsPerf01();
  if (wardenMutationGenerationPerf01 !== loadGeneration) return outingRecords;
  applyWardenOperationalRecordsPerf01(records);
  return outingRecords;
}

async function fetchWardenOperationalRecordsPerf01(requiredMutationGeneration) {
  const payload = buildTodayRecordsAccessPayload();
  const requestKey = getReadOnlyPostInFlightKeyPerf01("getTodayRecords", payload);
  const pendingEntry = inFlightApiPostsPerf01.get(requestKey);
  if (
    Number.isInteger(requiredMutationGeneration)
    && pendingEntry
    && pendingEntry.wardenMutationGeneration < requiredMutationGeneration
  ) {
    try {
      await pendingEntry.request;
    } catch (error) {
      // A fresh reconciliation is still required after an older read fails.
    }
  }
  const records = await apiPost("getTodayRecords", payload);
  if (!Array.isArray(records)) {
    throw new Error("Format rekod warden tidak sah.");
  }
  return records.map(mapLiveRecord);
}

function applyWardenOperationalRecordsPerf01(records) {
  outingRecords = records;
  if (typeof loadProfilePhotoThumbnailsForStudents === "function") {
    loadProfilePhotoThumbnailsForStudents(outingRecords.filter((record) => record.has_profile_photo).map((record) => record.student_id || record.studentId));
  }
}

function setWardenLoadingState(isLoading, clearCurrentView) {
  isWardenLoading = isLoading;
  if (els.wardenLoading) {
    els.wardenLoading.hidden = !isLoading;
  }
  if (els.wardenList) {
    els.wardenList.classList.toggle("is-loading", isLoading);
    if (clearCurrentView) {
      els.wardenList.innerHTML = "";
    }
  }
  if (els.wardenApprovedList) {
    els.wardenApprovedList.classList.toggle("is-loading", isLoading);
    if (clearCurrentView) {
      els.wardenApprovedList.innerHTML = "";
    }
  }
  if (els.wardenDepartureConfirmationList) {
    els.wardenDepartureConfirmationList.classList.toggle("is-loading", isLoading);
    if (clearCurrentView) {
      els.wardenDepartureConfirmationList.innerHTML = "";
    }
  }
  if (els.wardenSemesterList) {
    els.wardenSemesterList.classList.toggle("is-loading", isLoading);
    if (clearCurrentView) {
      els.wardenSemesterList.innerHTML = "";
    }
  }
}

function updateWardenLastUpdated() {
  wardenLastUpdatedAt = new Date();
  if (!els.wardenLastUpdated) {
    return;
  }
  const timeText = typeof formatTime === "function"
    ? formatTime(wardenLastUpdatedAt)
    : wardenLastUpdatedAt.toLocaleTimeString("ms-MY", { hour: "2-digit", minute: "2-digit" });
  els.wardenLastUpdated.textContent = `Dikemaskini: ${timeText}`;
}

function startWardenAutoRefresh() {
  if (!currentSession || currentSession.role !== "warden") {
    return;
  }
  if (wardenRefreshIntervalId) {
    return;
  }
  wardenRefreshIntervalId = setInterval(() => {
    if (!currentSession || currentSession.role !== "warden") {
      stopWardenAutoRefresh();
      return;
    }
    refreshWardenRecords("auto");
  }, 60000);
}

function stopWardenAutoRefresh() {
  if (wardenRefreshIntervalId) {
    clearInterval(wardenRefreshIntervalId);
    wardenRefreshIntervalId = null;
  }
}

function ensureWardenSemesterChecklist() {
  ensureWardenRefreshControls();
  if (currentSession && currentSession.role === "warden") {
    startWardenAutoRefresh();
    if (!wardenHasLoadedOnce && !isWardenLoading) {
      refreshWardenRecords("initial");
    }
  }

  if (!els.wardenList || els.wardenSemesterChecklist) {
    return;
  }

  const panel = document.createElement("section");
  panel.className = "semester-checklist-panel";
  panel.id = "wardenSemesterChecklist";
  panel.innerHTML = `
    <div class="semester-checklist-heading">
      <h3>Checklist Permohonan</h3>
      <span id="wardenSemesterCount"></span>
    </div>
    <div class="checklist-copy-controls">
      <div class="checklist-filter-pills" id="wardenChecklistFilterButtons" aria-label="Filter jenis permohonan">
        <button class="checklist-filter-pill active" type="button" data-checklist-type="all">Semua</button>
      </div>
      <button class="secondary-action checklist-copy-button" id="wardenCopyNamesButton" type="button">Copy Senarai Nama</button>
    </div>
    <div class="semester-checklist-summary" id="wardenSemesterSummary"></div>
    <div class="semester-checklist-list" id="wardenSemesterList"></div>
  `;
  const sectionAnchor = els.wardenApprovedList || els.wardenList;
  sectionAnchor.parentNode.insertBefore(panel, sectionAnchor.nextSibling);
  els.wardenSemesterChecklist = panel;
  els.wardenSemesterCount = panel.querySelector("#wardenSemesterCount");
  els.wardenSemesterSummary = panel.querySelector("#wardenSemesterSummary");
  els.wardenSemesterList = panel.querySelector("#wardenSemesterList");
  els.wardenChecklistFilterButtons = panel.querySelector("#wardenChecklistFilterButtons");
  els.wardenCopyNamesButton = panel.querySelector("#wardenCopyNamesButton");
  setupWardenChecklistCopyControls();
}

function renderWardenSemesterChecklist(records) {
  ensureWardenSemesterChecklist();
  if (!els.wardenSemesterList) {
    return;
  }

  wardenChecklistRecords = records.filter((record) => Boolean(record && record.jenis_permohonan));
  renderWardenChecklistTypeFiltersV220();
  const semesterRecords = filterWardenChecklistRecords(wardenChecklistRecords);
  if (els.wardenSemesterCount) {
    els.wardenSemesterCount.textContent = `Checklist Permohonan: ${semesterRecords.length} rekod`;
  }
  if (els.wardenSemesterSummary) {
    els.wardenSemesterSummary.textContent = requestChecklistTypeSummary(semesterRecords) + " · " + semesterChecklistSummary(semesterRecords);
  }

  if (!semesterRecords.length) {
    els.wardenSemesterList.innerHTML = emptyState("Tiada permohonan untuk dipaparkan.");
    return;
  }

  els.wardenSemesterList.innerHTML = semesterRecords.map(semesterChecklistItem).join("");
  els.wardenSemesterList.querySelectorAll("[data-semester-record-id]").forEach((button) => {
    if (button.dataset.semesterChecklistReady === "1") {
      return;
    }
    button.dataset.semesterChecklistReady = "1";
    button.addEventListener("click", () => {
      if (button.dataset.semesterAction === "focus") {
        scrollToRecordCard(button.dataset.semesterRecordId);
      }
    });
  });
}

function setupWardenChecklistCopyControls() {
  if (els.wardenChecklistFilterButtons && els.wardenChecklistFilterButtons.dataset.ready !== "1") {
    els.wardenChecklistFilterButtons.dataset.ready = "1";
    els.wardenChecklistFilterButtons.addEventListener("click", (event) => {
      const button = event.target.closest("[data-checklist-type]");
      if (!button) return;
      wardenChecklistTypeFilter = button.dataset.checklistType || "all";
      updateWardenChecklistFilterButtons();
      renderWardenSemesterChecklist(wardenChecklistRecords);
    });
  }

  if (els.wardenCopyNamesButton && els.wardenCopyNamesButton.dataset.ready !== "1") {
    els.wardenCopyNamesButton.dataset.ready = "1";
    els.wardenCopyNamesButton.addEventListener("click", copyWardenChecklistNames);
  }

  updateWardenChecklistFilterButtons();
}

function renderWardenChecklistTypeFiltersV220() {
  if (!els.wardenChecklistFilterButtons) return;
  const typeCodes = new Set();
  operationalOutingTypesV220.forEach((type) => typeCodes.add(type.type_code));
  wardenChecklistRecords.forEach((record) => typeCodes.add(record.jenis_permohonan));
  const types = Array.from(typeCodes)
    .filter(Boolean)
    .map((typeCode) => ({ type_code: typeCode, display_name: requestTypeLabel(typeCode) }))
    .sort((left, right) => left.display_name.localeCompare(right.display_name));
  if (wardenChecklistTypeFilter !== "all" && !typeCodes.has(wardenChecklistTypeFilter)) {
    wardenChecklistTypeFilter = "all";
  }
  els.wardenChecklistFilterButtons.innerHTML = [
    '<button class="checklist-filter-pill" type="button" data-checklist-type="all">Semua</button>',
    ...types.map((type) => `<button class="checklist-filter-pill" type="button" data-checklist-type="${escapeHtml(type.type_code)}">${escapeHtml(type.display_name)}</button>`)
  ].join("");
  updateWardenChecklistFilterButtons();
}

function updateWardenChecklistFilterButtons() {
  if (!els.wardenChecklistFilterButtons) {
    return;
  }

  els.wardenChecklistFilterButtons.querySelectorAll("[data-checklist-type]").forEach((button) => {
    button.classList.toggle("active", button.dataset.checklistType === wardenChecklistTypeFilter);
  });
}

function filterWardenChecklistRecords(records) {
  if (wardenChecklistTypeFilter === "all") {
    return records;
  }
  return records.filter((record) => record.jenis_permohonan === wardenChecklistTypeFilter);
}

async function copyWardenChecklistNames() {
  const activeRecords = filterWardenChecklistRecords(wardenChecklistRecords)
    .filter(isWardenChecklistCopyActiveRecord);

  if (!activeRecords.length) {
    showError("Tiada senarai aktif untuk disalin.", "Tiada Rekod Aktif");
    return;
  }

  const text = buildWardenChecklistCopyText(activeRecords);
  const button = els.wardenCopyNamesButton;
  const originalText = button ? button.textContent : "";
  if (button) {
    button.disabled = true;
    button.textContent = "Menyalin...";
  }

  try {
    await copyTextToClipboard(text);
    showSuccess("Senarai nama telah disalin.", "Senarai Disalin");
  } catch (error) {
    console.error("Copy senarai nama gagal.", error);
    showError("Senarai nama gagal disalin. Sila cuba semula.", "Copy Gagal");
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = originalText || "Copy Senarai Nama";
    }
  }
}

function isWardenChecklistCopyActiveRecord(record) {
  return Boolean(record && (
    record.status === STATUS.pending ||
    record.status === STATUS.approved ||
    record.status === STATUS.out ||
    record.status === STATUS.returned
  ));
}

function buildWardenChecklistCopyText(records) {
  const header = getWardenChecklistCopyHeader();
  const names = records.map((record, index) => {
    const name = record.studentName || record.nama || record.name || "-";
    return `${getWardenChecklistCopyStatusIcon(record)} ${index + 1}. ${name}`;
  });
  return [
    header,
    "",
    ...names,
    "",
    "Petunjuk:",
    "🟡 Menunggu kelulusan",
    "🟢 Diluluskan",
    "🚶 Sedang keluar",
    "🌙 Sedang bermalam",
    "🏖️ Sedang bercuti",
    "✅ Sudah balik ke asrama",
    "🔴 Lewat"
  ].join("\n");
}

function getContextualStatusDisplay(record) {
  const item = record || {};
  if (isSemesterChecklistLate(item)) {
    return { key: "late", icon: "🔴", label: "Lewat" };
  }
  if (item.status === STATUS.out) {
    if (item.jenis_permohonan === REQUEST_TYPE.semester) {
      return { key: "out", icon: "🏖️", label: "Sedang Bercuti" };
    }
    if (item.jenis_permohonan === REQUEST_TYPE.overnight) {
      return { key: "out", icon: "🌙", label: "Sedang Bermalam" };
    }
    return { key: "out", icon: "🚶", label: "Sedang Keluar" };
  }
  if (item.status === STATUS.pending) return { key: "pending", icon: "🟡", label: "Menunggu Kelulusan" };
  if (item.status === STATUS.approved) return { key: "approved", icon: "🟢", label: approvalStatusLabel(item) };
  if (item.status === STATUS.returned) return { key: "returned", icon: "✅", label: "Sudah Pulang" };
  if (item.status === STATUS.rejected) return { key: "rejected", icon: "•", label: "Ditolak" };
  if (item.status === STATUS.studentCancelled) return { key: "cancelled", icon: "•", label: "Dibatalkan oleh Pelajar" };
  if (item.status === STATUS.adminClosed) return { key: "cancelled", icon: "•", label: "Ditutup Admin" };
  return { key: "unknown", icon: "•", label: item.status || "-" };
}

function getWardenChecklistCopyStatusIcon(record) {
  return getContextualStatusDisplay(record).icon;
}

function getWardenChecklistCopyHeader() {
  if (wardenChecklistTypeFilter === "all") return "SENARAI NAMA PERMOHONAN eOUTING";
  return "SENARAI NAMA PERMOHONAN " + requestTypeLabel(wardenChecklistTypeFilter).toUpperCase();
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    const copied = document.execCommand("copy");
    if (!copied) {
      throw new Error("execCommand copy returned false");
    }
  } finally {
    document.body.removeChild(textarea);
  }
}

function semesterChecklistItem(record) {
  const recordId = getRecordId(record);
  const status = semesterChecklistStatus(record);
  const canFocusCard = record.status === STATUS.pending;
  return `
    <button class="semester-checklist-item${canFocusCard ? "" : " is-readonly"}" type="button" data-semester-action="${canFocusCard ? "focus" : "readonly"}" data-semester-record-id="${escapeHtml(recordId)}" aria-disabled="${canFocusCard ? "false" : "true"}">
      <span class="semester-status-icon semester-status-${status.key}" aria-hidden="true">${getWardenChecklistCopyStatusIcon(record)}</span>
      <span class="semester-checklist-main">
        <strong>${escapeHtml(record.studentName || record.nama || "-")}</strong>
        <small>${escapeHtml(record.className || record.kelas || "-")}</small>
      </span>
      <span class="semester-checklist-meta">
        <span>${escapeHtml(requestChecklistDateTime(record))}</span>
        <small class="request-type-badge request-type-${escapeHtml(record.jenis_permohonan || "unknown")}">${escapeHtml(requestChecklistTypeLabel(record))}</small>
        <small class="semester-status-badge semester-status-${status.key}">${escapeHtml(status.label)}</small>
      </span>
    </button>
  `;
}

function requestChecklistDateTime(record) {
  const requestType = record.jenis_permohonan;
  if (record.tarikh_balik || record.returnDate || record.masa_balik_dijangka || record.expectedReturnTime ||
      requestType === REQUEST_TYPE.overnight || requestType === REQUEST_TYPE.semester) {
    return formatExpectedReturnV160(record);
  }

  const dateText = formatDisplayDateV160(record.tarikh || record.requestDate || record.requestedAt || record.masa_mohon);
  const timeText = formatDisplayTimeV165(record.masa_keluar || record.masa_masuk || record.masa_mohon || record.requestedAt);
  return dateText === "-" && timeText === "-" ? "-" : `${dateText} ${timeText}`;
}

function requestChecklistTypeLabel(record) {
  const type = record && record.jenis_permohonan;
  return requestTypeLabel(type) || "-";
}

function requestChecklistTypeSummary(records) {
  if (!records.length) {
    return "Tiada jenis permohonan.";
  }

  const counts = records.reduce((acc, record) => {
    const type = record.jenis_permohonan || "unknown";
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  return Object.keys(counts)
    .sort((left, right) => requestTypeLabel(left).localeCompare(requestTypeLabel(right)))
    .map((type) => `${requestTypeLabel(type)}: ${counts[type]}`)
    .join(" · ");
}

function semesterChecklistSummary(records) {
  if (!records.length) {
    return "Tiada permohonan.";
  }

  const counts = records.reduce((acc, record) => {
    const status = semesterChecklistStatus(record);
    acc[status.key] = (acc[status.key] || 0) + 1;
    return acc;
  }, {});
  const parts = [
    ["pending", "Menunggu"],
    ["approved", "Diluluskan"],
    ["rejected", "Ditolak"],
    ["out", "Sedang Keluar"],
    ["returned", "Selesai"],
    ["late", "Lewat"]
  ];

  return parts
    .filter(([key]) => counts[key])
    .map(([key, label]) => `${label}: ${counts[key]}`)
    .join(" · ") || "Tiada status aktif.";
}

function semesterChecklistStatus(record) {
  return getContextualStatusDisplay(record);
}

function isSemesterChecklistLate(record) {
  return Boolean(record && (
    record.lewat === true ||
    String(record.lewat || "").trim().toLowerCase() === "ya" ||
    String(record.lewatText || "").trim().toLowerCase() === "ya" ||
    isHostelReturnLateV160(record)
  ));
}

async function initApp() {
  setupAppVersionUi();
  if (els.betaApiIndicator) {
    els.betaApiIndicator.hidden = !ACTIVE_API_ENDPOINT_V200.isBeta;
  }
  setupServiceWorkerUpdates();
  setupAccessEnhancements();
  setupFooterActionsVisibilityV166();
  setupSemesterRequestV160();
  setupSafeStudentRefreshV161();
  setupFeedbackMessageObservers();
  updateEmergencyFields();
  updatePulangBermalamFields();
  updateSemesterFieldsV160();
  updateStudentSubmitState();
  updateClock();
  if (ALLOW_MOCK_MODE) {
    setMockMode("");
    refreshStudentClassChoicesV200();
    const adminRestoreResult = await restoreSavedAdminSessionV220();
    if (adminRestoreResult === null) await restoreSavedSession();
    return;
  } else {
    updateDataModeIndicator();
  }
  const adminRestoreResult = await restoreSavedAdminSessionV220();
  if (adminRestoreResult === true) {
    isLiveMode = true;
    dataModeMessage = "";
    updateDataModeIndicator();
    updateFooterActionsVisibility();
    return;
  }
  const mastersRequest = loadLiveMasters();
  // Sesi pelajar tidak perlukan senarai nama, jadi pulihkan terus tanpa menunggunya.
  const restoreStudentNow = adminRestoreResult === null &&
    Boolean(getGasWebAppUrlV200()) &&
    getSavedSession()?.role === "student";
  if (restoreStudentNow) {
    isLiveMode = true;
    await restoreSavedSession();
  }
  await mastersRequest;
  refreshStudentClassChoicesV200();
  if (!restoreStudentNow && isLiveMode && adminRestoreResult === null) await restoreSavedSession();
  updateFooterActionsVisibility();
}

initApp();
setInterval(updateClock, 1000);


function clearAdminTraceReport() {
  const report = document.querySelector("#adminTraceReport"), print = document.querySelector("#adminTracePrint");
  if (report) report.innerHTML = "";
  if (print) print.hidden = true;
}

async function loadAdminTraceStudents() {
  if (!currentSession || currentSession.role !== "admin") return;
  const session = currentSession;
  const select = document.querySelector("#adminTraceStudent");
  clearAdminTraceReport();
  select.innerHTML = '<option value="">Pilih pelajar</option>';
  try {
    const response = await apiPost("getAdminStudents", buildAdminCredentialPayloadV200());
    if (currentSession !== session) return;
    const students = Array.isArray(response) ? response : response.students || [];
    select.innerHTML += students.map((s) => '<option value="' + escapeHtml(s.student_id) + '">' + escapeHtml(s.nama) + ' (' + escapeHtml(s.student_id) + ')</option>').join("");
  } catch (error) { if (currentSession === session) document.querySelector("#adminTraceMessage").textContent = cleanApiError(error.message); }
}

function formatAdminTraceDateTime(value) {
  if (!value) return "-";
  const text = String(value);
  const dateOnly = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (dateOnly) return dateOnly[3] + "/" + dateOnly[2] + "/" + dateOnly[1];
  const date = parseFlexibleDate(value);
  if (!date || !Number.isFinite(date.getTime())) return text;
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kuala_Lumpur", day: "2-digit", month: "2-digit", year: "numeric", hour: "numeric", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type).value;
  const hour = Number(get("hour"));
  const period = hour < 12 ? "PG" : hour < 19 ? "PTG" : "MLM";
  return get("day") + "/" + get("month") + "/" + get("year") + ", " + (hour % 12 || 12) + ":" + get("minute") + " " + period;
}

function getAdminTracePrintCss() {
  return `@page { size:A4 landscape; margin:8mm; }

html,body{display:block;width:100%;max-width:none;height:auto;min-height:0;margin:0;padding:0;background:#fff}
  #adminTracePrintCopy{display:block!important;position:static!important;box-sizing:border-box;width:100%!important;max-width:none!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;color:#000;background:#fff;font:10pt/1.25 Arial,sans-serif;break-inside:auto}
  #adminTracePrintCopy *{box-sizing:border-box;max-width:none;box-shadow:none;text-shadow:none}
  #adminTracePrintCopy .trace-report-heading{text-align:center;margin:0 0 3mm;padding:0;break-inside:avoid}
  #adminTracePrintCopy .trace-report-logo{display:block;width:200px;max-width:100%;height:auto;object-fit:contain;margin:0 auto 2mm}
  #adminTracePrintCopy h2{font-size:12pt;line-height:1.2;margin:0 0 1mm}
  #adminTracePrintCopy h3{font-size:11pt;line-height:1.2;margin:0}
  #adminTracePrintCopy .trace-metadata{display:grid;grid-template-columns:1fr 1fr;gap:1mm 5mm;margin:0 0 2mm;break-inside:avoid}
  #adminTracePrintCopy p{margin:0;font-size:inherit;line-height:inherit}
  #adminTracePrintCopy .trace-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3mm;margin:0 0 3mm;break-inside:avoid}
  #adminTracePrintCopy .trace-summary p{padding:2mm;border:1px solid #777;border-radius:0}
  #adminTracePrintCopy .admin-table-wrap{display:block;overflow:visible;max-height:none;margin:0;padding:0;break-inside:auto}
  #adminTracePrintCopy table{width:100%;border-collapse:collapse;table-layout:fixed;margin:0;font-size:9pt;line-height:1.2;break-inside:auto}
  #adminTracePrintCopy th,#adminTracePrintCopy td{border:1px solid #777;padding:1.5mm;overflow-wrap:anywhere;vertical-align:top;color:#000}
  #adminTracePrintCopy th{font-size:9pt;font-weight:700;background:#eee}
  #adminTracePrintCopy th:nth-child(3){width:24%}
  #adminTracePrintCopy thead{display:table-header-group}
  #adminTracePrintCopy tr{break-inside:avoid}
  #adminTracePrintCopy tbody tr:last-child{break-after:avoid}
  #adminTracePrintCopy .trace-report-notes{display:block;position:static;margin:2mm 0 0;padding:0;font-size:8.5pt;line-height:1.2;break-inside:avoid;break-before:avoid}
  #adminTracePrintCopy .trace-report-notes p + p{margin-top:1mm}`;
}

function buildAdminTracePrintDocument(reportHtml) {
  // Only the already escaped report markup is copied, never the app document.
  const logoUrl = escapeHtml(new URL("assets/eouting-header-logo.png", document.baseURI).href);
  const report = reportHtml.replace('src="assets/eouting-header-logo.png"', 'src="' + logoUrl + '"');
  return '<!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Laporan Jejak Pergerakan Pelajar</title><style>' + getAdminTracePrintCss() + '</style></head><body><article id="adminTracePrintCopy">' + report + '</article></body></html>';
}

async function waitForAdminTracePrintReady(printWindow) {
  const doc = printWindow.document;
  if (doc.readyState !== "complete") {
    await new Promise((resolve) => printWindow.addEventListener("load", resolve, { once: true }));
  }
  await Promise.all(Array.from(doc.images, (image) => new Promise((resolve, reject) => {
    const loaded = () => image.naturalWidth > 0 ? resolve() : reject(new Error("Imej laporan gagal dimuatkan."));
    if (image.complete) loaded();
    else { image.addEventListener("load", loaded, { once: true }); image.addEventListener("error", () => reject(new Error("Imej laporan gagal dimuatkan.")), { once: true }); }
  })));
  if (doc.fonts && doc.fonts.ready) await doc.fonts.ready;
  // Allow Safari to lay out the fully loaded standalone document before print.
  await new Promise((resolve) => printWindow.setTimeout(resolve, 100));
}

async function printAdminTraceReport(reportHtml) {
  const session = currentSession;
  if (session?.role !== "admin" || !reportHtml) return;
  const message = document.querySelector("#adminTraceMessage");
  const button = document.querySelector("#adminTracePrint");
  let printWindow;
  try {
    // Open before any await, while still in the user's click gesture (iOS).
    printWindow = window.open("", "_blank");
    if (!printWindow) throw new Error("Tetingkap cetakan disekat. Benarkan pop-up untuk eOuting dan cuba lagi.");
    printWindow.opener = null;
    button.disabled = true;
    message.textContent = "Menyediakan laporan untuk cetakan...";
    printWindow.document.open();
    printWindow.document.write(buildAdminTracePrintDocument(reportHtml));
    printWindow.document.close();
    await waitForAdminTracePrintReady(printWindow);
    if (currentSession !== session || currentSession?.role !== "admin") { printWindow.close(); return; }
    if (printWindow.closed) throw new Error("Tetingkap cetakan ditutup. Cuba lagi.");
    printWindow.addEventListener("afterprint", () => printWindow.close(), { once: true });
    printWindow.focus();
    printWindow.print();
    message.textContent = "Jika dialog cetakan tidak muncul, gunakan menu Cetak / Kongsi pada tetingkap laporan.";
  } catch (error) {
    // Never fall back to window.print(): it would print the entire application.
    if (currentSession === session) message.textContent = error.message || "Cetakan gagal. Cuba lagi atau gunakan menu Cetak / Kongsi pada tetingkap laporan.";
  } finally { button.disabled = false; }
}

function renderAdminTraceReport(data) {
  const e = escapeHtml;
  return '<header class="trace-report-heading"><img class="trace-report-logo" src="assets/eouting-header-logo.png" alt="eOuting ITU SKM OLP"><h2>INSTITUT TEKNOLOGI UNGGAS</h2><h3>LAPORAN JEJAK PERGERAKAN PELAJAR</h3></header>' +
    '<div class="trace-metadata"><p><strong>Nama Pelajar:</strong> ' + e(data.student.name) + '</p><p><strong>Student ID:</strong> ' + e(data.student.student_id) + '</p><p><strong>Kelas:</strong> ' + e(data.student.class) + '</p><p><strong>Tempoh Semakan:</strong> ' + e(formatAdminTraceDateTime(data.period.start_date)) + ' hingga ' + e(formatAdminTraceDateTime(data.period.end_date)) + '</p><p><strong>Tarikh/Masa Laporan Dijana:</strong> ' + e(formatAdminTraceDateTime(data.generated_at)) + '</p></div>' +
    '<div class="trace-summary"><p>Jumlah rekod: ' + e(data.summary.total_records) + '</p><p>Outing selesai: ' + e(data.summary.completed_outings) + '</p><p>Jumlah tempoh direkodkan: ' + e(data.summary.total_duration_label) + '</p></div>' +
    (data.records.length ? '<div class="admin-table-wrap"><table><thead><tr><th>Tarikh</th><th>Jenis Outing</th><th>Tujuan / Lokasi</th><th>Masa Keluar</th><th>Masa Masuk</th><th>Tempoh</th><th>Status</th></tr></thead><tbody>' + data.records.map((r) => '<tr>' + [formatAdminTraceDateTime(r.tarikh), requestTypeLabel(r.jenis_permohonan), [r.tujuan,r.lokasi].filter(Boolean).join(' / '), r.masa_keluar ? formatAdminTraceDateTime(r.masa_keluar) : '-', r.masa_masuk ? formatAdminTraceDateTime(r.masa_masuk) : '-', r.duration_label || '-', r.status].map((v) => '<td>' + e(v || '-') + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' : '<p>Tiada rekod pergerakan keluar direkodkan dalam eOuting bagi tempoh ini.</p>') +
    '<footer class="trace-report-notes"><p>Laporan ini berdasarkan rekod pergerakan yang direkodkan dalam sistem eOuting sahaja.</p><p>Julat ditapis mengikut tarikh permohonan; tempoh ialah keseluruhan pasangan masa keluar/masuk yang sah, bukan dipotong kepada julat.</p></footer>';
}

document.querySelector("#adminTraceTab")?.addEventListener("click", () => {
  if (currentSession?.role === "admin") setAdminSectionV200("trace");
});
document.querySelector("#adminTraceForm")?.addEventListener("change", clearAdminTraceReport);
document.querySelector("#adminTraceForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (currentSession?.role !== "admin") return;
  const session = currentSession, button = event.currentTarget.querySelector("button");
  const message = document.querySelector("#adminTraceMessage");
  clearAdminTraceReport(); button.disabled = true; message.textContent = "Memuatkan jejak...";
  const payload = { ...buildAdminCredentialPayloadV200(), student_id: document.querySelector("#adminTraceStudent").value, start_date: document.querySelector("#adminTraceStart").value, end_date: document.querySelector("#adminTraceEnd").value };
  try {
    const data = await apiPost("getAdminStudentMovementTrace", payload);
    if (currentSession !== session || currentSession?.role !== "admin" || activeAdminSectionV200 !== "trace") return;
    if (payload.student_id !== document.querySelector("#adminTraceStudent").value || payload.start_date !== document.querySelector("#adminTraceStart").value || payload.end_date !== document.querySelector("#adminTraceEnd").value) return;
    document.querySelector("#adminTraceReport").innerHTML = renderAdminTraceReport(data);
    document.querySelector("#adminTracePrint").hidden = false; message.textContent = "";
  } catch (error) { if (currentSession === session) message.textContent = cleanApiError(error.message); }
  finally { button.disabled = false; }
});
document.querySelector("#adminTracePrint")?.addEventListener("click", () => {
  if (currentSession?.role !== "admin" || !document.querySelector("#adminTraceReport").innerHTML) return;
  printAdminTraceReport(document.querySelector("#adminTraceReport").innerHTML);
});
