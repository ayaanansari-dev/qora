import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
 container: {
  flex: 1,
  paddingHorizontal: 20,
},

  header: {
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 5,
    fontSize: 14,
  },

//   card: {
//     marginHorizontal: 16,
//     marginBottom: 15,
//     borderRadius: 14,
//     padding: 18,
//     borderWidth: 1,
//     elevation: 2,
//   },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  date: {
    fontSize: 18,
    fontWeight: "600",
  },

  time: {
    marginTop: 12,
    fontSize: 15,
  },

  badge: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },

  badgeText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "600",
  },

  actionRow: {
    flexDirection: "row",
    marginTop: 18,
    justifyContent: "space-between",
  },

  editBtn: {
    flex: 1,
    marginRight: 10,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  deleteBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  btnText: {
    color: "#FFF",
    fontWeight: "600",
  },

  empty: {
    marginTop: 120,
    alignItems: "center",
  },

  fab: {
    position: "absolute",
    right: 20,
    bottom: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },

  fabText: {
    color: "#FFF",
    fontSize: 30,
    fontWeight: "700",
  },
  inputBox: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
},

cancelBtn: {
    backgroundColor: "#EF4444",
    flex: 1,
    marginRight: 10,
    alignItems: "center",
    padding: 14,
    borderRadius: 10,
},

saveBtn: {
    backgroundColor: "#2563EB",
    flex: 1,
    alignItems: "center",
    padding: 14,
    borderRadius: 10,
},
primaryButton: {
  backgroundColor: "#2563EB",
  height: 50,
  borderRadius: 10,
  justifyContent: "center",
  alignItems: "center",
  marginTop: 10,
},

secondaryButton: {
  backgroundColor: "#EF4444",
  height: 50,
  borderRadius: 10,
  justifyContent: "center",
  alignItems: "center",
  marginTop: 10,
},

buttonText: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "600",
},
subText: {
    fontSize: 14,
    marginTop: 5,
},
card: {
  backgroundColor: "#FFFFFF",
  borderRadius: 16,
  padding: 20,
  marginBottom: 18,
  elevation: 3,

  shadowColor: "#000",
  shadowOffset: {
    width: 0,
    height: 2,
  },
  shadowOpacity: 0.08,
  shadowRadius: 4,
},

  cardText: {
    fontSize: 18,
    fontWeight: "600",
  },

  logout: {
    marginTop: 25,
    padding: 18,
    borderRadius: 12,
  },

  logoutText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
  editButton: {
    backgroundColor: "#2563EB",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  editButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "90%",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  modalButtonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalCancelButton: {
    backgroundColor: "#EF4444",
    flex: 1,
    marginRight: 10,
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
  },
  modalSaveButton: {
    backgroundColor: "#2563EB",
    flex: 1,
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
  },
  modalButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
    pickerContainer: {
  borderWidth: 1,
  borderRadius: 10,
  marginBottom: 15,
  overflow: "hidden",
},
// Dashboard
dashboardTitle: {
  fontSize: 30,
  fontWeight: "700",
  marginTop: 20,
},

dashboardSubtitle: {
  fontSize: 15,
  marginTop: 6,
  marginBottom: 25,
},

dashboardCard: {
  backgroundColor: "#FFFFFF",
  borderRadius: 16,
  padding: 22,
  marginBottom: 18,
  elevation: 3,
  shadowColor: "#000",
  shadowOffset: {
    width: 0,
    height: 2,
  },
  shadowOpacity: 0.08,
  shadowRadius: 4,
},

dashboardCardTitle: {
  fontSize: 18,
  fontWeight: "600",
},

dashboardCardSubtitle: {
  marginTop: 6,
  fontSize: 14,
  color: "#6B7280",
},

dashboardLogout: {
  marginTop: 20,
  backgroundColor: "#DC2626",
  paddingVertical: 16,
  borderRadius: 12,
  alignItems: "center",
},

dashboardLogoutText: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "700",
},
loadingContainer: {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
},
});