import { motion } from 'framer-motion';
import { TextField, Button, ThemeProvider, createTheme } from '@mui/material';
import { Send } from '@mui/icons-material';

// Create a custom MUI theme for dark mode 
const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#f5b041',
        },
        background: {
            default: '#121212',
            paper: '#1e1e1e',
        }
    },
    typography: {
        fontFamily: '"Inter", "system-ui", sans-serif',
    }
});

const Contact = () => {
    return (
        <ThemeProvider theme={darkTheme}>
            <section className="py-20 md:py-32 w-full bg-background min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-16 text-center"
                    >
                        <span className="text-primary font-semibold tracking-widest uppercase text-xs md:text-sm mb-4 block">
                            Get In Touch
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 text-white uppercase tracking-tight">
                            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-500">Create</span>
                        </h1>
                        <p className="text-textSecondary text-lg max-w-2xl mx-auto">
                            Ready to start your next visual project? Drop a message and let's discuss how we can bring your vision to life.
                        </p>
                    </motion.div>

                    <div className="max-w-3xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6 }}
                            className="bg-surface border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
                        >
                            {/* Subtle accent glow */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />

                            <form className="relative z-10 space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <TextField
                                        fullWidth
                                        label="Name"
                                        variant="outlined"
                                        required
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'rgba(255,255,255,0.03)' } }}
                                    />
                                    <TextField
                                        fullWidth
                                        label="Email"
                                        type="email"
                                        variant="outlined"
                                        required
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'rgba(255,255,255,0.03)' } }}
                                    />
                                </div>

                                <TextField
                                    fullWidth
                                    label="Subject"
                                    variant="outlined"
                                    required
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'rgba(255,255,255,0.03)' } }}
                                />

                                <TextField
                                    fullWidth
                                    label="Message / Project Details"
                                    multiline
                                    rows={6}
                                    variant="outlined"
                                    required
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'rgba(255,255,255,0.03)' } }}
                                />

                                <div className="pt-4 text-center">
                                    <Button
                                        variant="contained"
                                        size="large"
                                        type="submit"
                                        endIcon={<Send />}
                                        sx={{
                                            bgcolor: '#f5b041',
                                            color: '#000',
                                            fontWeight: 'bold',
                                            px: 6,
                                            py: 1.5,
                                            borderRadius: '9999px',
                                            textTransform: 'none',
                                            fontSize: '1.05rem',
                                            '&:hover': { bgcolor: '#e6a130' }
                                        }}
                                    >
                                        Send Message
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </ThemeProvider>
    );
};

export default Contact;
