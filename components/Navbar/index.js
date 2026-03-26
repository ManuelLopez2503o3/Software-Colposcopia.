import React, { useRef, useState, useEffect } from "react";
import { IconButton, Badge } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import {
  SidebarContainer,
  CustomBox,
  CustomIconButton,
  CustomDrawer,
} from "./styledSidebar";
import Link from "next/link";
import { useRouter } from "next/router";
import { List, ListItem, ListItemText, ListItemButton } from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import useNotifications from "../../features/agendaClinic/hooks/useNotifications";
import moment from "moment";

export default function Sidebar() {
  const { todayAppointments } = useNotifications();
  const [menuVisible, setMenuVisible] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const notificationRef = useRef(null);
  const router = useRouter();
  const currentPath = router.pathname;
  const isStudiesPage = currentPath === "/Study";

  const navLinks = [
    { title: "INICIO", path: "/" },
    { title: "PACIENTES", path: "patients" },
    { title: "ESTUDIOS", path: "studies" },
    { title: "AGENDA", path: "agenda" },
    { title: "REPORTE", path: "report" },
    { title: <SettingsIcon />, path: "personalizareporte" },
  ];

  const toggleNotifications = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  const handleClickOutside = (event) => {
    if (notificationRef.current && !notificationRef.current.contains(event.target)) {
      setIsNotificationOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <SidebarContainer>
      <img src="/img/logo-prazise-a.png" alt="Logo" className="logo" />

      <CustomBox>
        <div className="actions">
          <nav>
            <ul className="menuHorizontal">
              {navLinks.map((link) => (
                <li key={link.title}>
                  <Link href={link.path} passHref legacyBehavior>
                    <a
                      style={{
                        pointerEvents: isStudiesPage ? "none" : "auto",
                        color: isStudiesPage ? "grey" : "inherit",
                      }}
                    >
                      {link.title}
                    </a>
                  </Link>
                </li>
              ))}

              {/* Ícono de Notificación */}
              <li style={{ position: "relative", marginRight: "20px" }}>
                <IconButton onClick={toggleNotifications} style={{ color: "#1976D2", fontSize: "1.7em", marginRight: "20px" }}>
                  <Badge
                    badgeContent={
                      todayAppointments.filter((appointment) =>
                        moment(appointment.start).isAfter(moment())
                      ).length
                    }
                    color="error"
                  >
                    <NotificationsIcon fontSize="inherit" />
                  </Badge>
                </IconButton>

                {isNotificationOpen && (
                  <div ref={notificationRef} style={{
                    position: "absolute",
                    top: "30px",
                    right: "0",
                    background: "white",
                    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
                    borderRadius: "10px",
                    padding: "10px",
                    minWidth: "200px",
                    zIndex: 9999,
                  }}>
                    <h4 style={{ color: "#0D47A1", margin: "0 0 10px 0", borderBottom: "1px solid #E0E0E0", paddingBottom: "5px" }}>
                      Citas de Hoy
                    </h4>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                      {todayAppointments.length === 0 ? (
                        <li style={{ padding: "10px", textAlign: "center", color: "#888" }}>
                          No hay citas programadas para hoy.
                        </li>
                      ) : (
                        todayAppointments
                          .filter((appointment) =>
                            moment(appointment.start).isAfter(moment())
                          )
                          .sort((a, b) => new Date(a.start) - new Date(b.start))
                          .map((appointment, index) => (
                            <li key={index} style={{
                              marginBottom: "5px",
                              padding: "5px",
                              borderBottom: "1px solid #F0F0F0",
                            }}>
                              <span style={{ color: "#0D47A1", fontWeight: "bold" }}>
                                {appointment.patientName}
                              </span>{" "}
                              -{" "}
                              <span style={{ color: "#0D47A1" }}>
                                {moment(appointment.start).format("HH:mm")}
                              </span>
                            </li>
                          ))
                      )}
                    </ul>
                  </div>
                )}
              </li>
            </ul>
          </nav>
        </div>
      </CustomBox>

      <CustomIconButton size="large" onClick={() => setMenuVisible(true)} disabled={isStudiesPage}>
        <span>&#9776;</span>
      </CustomIconButton>

      <CustomDrawer open={menuVisible} anchor="right" onClose={() => setMenuVisible(false)}>
        <List>
          {navLinks.map((link) => (
            <ListItem key={link.title}>
              <Link href={link.path} passHref legacyBehavior>
                <ListItemButton
                  component="a"
                  disabled={isStudiesPage}
                  style={{
                    pointerEvents: isStudiesPage ? "none" : "auto",
                    color: isStudiesPage ? "grey" : "inherit",
                  }}
                >
                  <ListItemText primary={link.title} />
                </ListItemButton>
              </Link>
            </ListItem>
          ))}
        </List>
      </CustomDrawer>
    </SidebarContainer>
  );
}
