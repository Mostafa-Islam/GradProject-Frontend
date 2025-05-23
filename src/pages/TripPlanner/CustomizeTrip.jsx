import {
    Box,
    Typography,
    TextField,
    MenuItem,
    Button,
    ToggleButton,
    ToggleButtonGroup
} from "@mui/material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import dayjs from "dayjs";
// import { useNavigate } from "react-router-dom";

const destinations = ["Paris", "Rome", "Tokyo", "New York", "Cairo"];
const activitiesList = [
    "Beaches", "Museums", "Cuisines", "Shopping",
    "Castles", "Parks", "Landmarks", "Religion Places", "History", "Night Life", "Family"
];

const validationSchema = Yup.object().shape({
    destination: Yup.string().required("Destination is required"),
    startDate: Yup.date().required("Start date is required"),
    endDate: Yup.date()
        .required("End date is required")
        .min(Yup.ref("startDate"), "End date can't be before start date"),
    activities: Yup.array().min(1, "Please select at least one activity"),
});

const CustomizeTrip = () => {
    // const navigate = useNavigate();

    return (
        <Box maxWidth={600} mx="auto" px={2} sx={{ mt: { xs: '5rem', md: '7rem' } }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
                Customize a trip based on your preferences
            </Typography>
            <Typography variant="body2" color="textSecondary" mb={4}>
                ALR7LA AI is made just for you to save your time and effort! generating the most authentic trip
            </Typography>

            <Formik
                initialValues={{
                    destination: "",
                    startDate: null,
                    endDate: null,
                    activities: [],
                }}
                validationSchema={validationSchema}
                onSubmit={(values, { resetForm }) => {
                    const data = {
                        ...values,
                        startDate: values.startDate?.format("YYYY-MM-DD"),
                        endDate: values.endDate?.format("YYYY-MM-DD"),
                    };
                    resetForm();
                    console.log("Form submitted:", data);
                }}
            >
                {({ values, errors, touched, handleChange, setFieldValue }) => (
                    <Form>
                        <Typography variant="subtitle1" mb={1}>What is your destination?</Typography>
                        <TextField
                            select
                            fullWidth
                            name="destination"
                            value={values.destination}
                            onChange={handleChange}
                            error={touched.destination && Boolean(errors.destination)}
                            helperText={touched.destination && errors.destination}
                            sx={{ mb: 4 }}
                        >
                            {destinations.map((place) => (
                                <MenuItem key={place} value={place}>
                                    {place}
                                </MenuItem>
                            ))}
                        </TextField>

                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <Box display="flex" justifyContent="space-between" gap={2} mb={4}>
                                <DatePicker
                                    label="Trip start date"
                                    value={values.startDate}
                                    onChange={(val) => setFieldValue("startDate", val)}
                                    minDate={dayjs()}
                                    renderInput={(params) => (
                                        <TextField
                                            fullWidth
                                            {...params}
                                            name="startDate"
                                            error={Boolean(touched.startDate && errors.startDate)}
                                            helperText={touched.startDate && errors.startDate}
                                        />
                                    )}
                                />
                                <DatePicker
                                    label="Trip End date"
                                    value={values.endDate}
                                    onChange={(val) => setFieldValue("endDate", val)}
                                    minDate={values.startDate ? values.startDate : dayjs()}
                                    renderInput={(params) => (
                                        <TextField
                                            fullWidth
                                            {...params}
                                            name="endDate"
                                            error={Boolean(touched.endDate && errors.endDate)}
                                            helperText={touched.endDate && errors.endDate}
                                        />
                                    )}
                                />
                            </Box>
                        </LocalizationProvider>

                        <Typography variant="subtitle1" mb={1}>
                            What activities are you interested in?
                        </Typography>
                        <ToggleButtonGroup
                            value={values.activities}
                            onChange={(e, val) => {
                                if (val.length > 0) {
                                    setFieldValue("activities", val);
                                }
                            }}
                            sx={{ flexWrap: "wrap", gap: 1, mb: 1 }}
                            exclusive={false}
                        >
                            {activitiesList.map((activity) => (
                                <ToggleButton key={activity} value={activity}>
                                    {activity}
                                </ToggleButton>
                            ))}
                        </ToggleButtonGroup>
                        {touched.activities && errors.activities && (
                            <Typography variant="caption" color="error" mb={2} display="block">
                                {errors.activities}
                            </Typography>
                        )}                        <Box textAlign="center" mt={4}>
                            <Button
                                variant="contained"
                                type="submit"
                                sx={{
                                    borderRadius: "999px",
                                    px: 5,
                                    backgroundColor: "black",
                                    '&:hover': { backgroundColor: "#333" }
                                }}
                                onClick={() => {
                                    // Here you would normally submit the form
                                    // After form processing, navigate to the result page
                                    navigate('/trip-result');
                                }}
                            >
                                Generate Trip
                            </Button>
                        </Box>
                    </Form>
                )}
            </Formik>
        </Box>
    );
};

export default CustomizeTrip;
