export const createEvent = (start, end, title, patientId) => {
  return {
    start,
    end,
    title,
    patientId, 
    allDay: false, 
  };
};
