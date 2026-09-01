import { useState } from "react";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage, type FormikHelpers } from "formik";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "@/layout/AuthLayout";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/HabitTracker_icon_transparent.png";
import { useLoginMutation } from "@/services/authApi";
import { setCredentials } from "@/store/authSlice";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

interface LoginFormValues {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);

  const initialValues = {
    email: "",
    password: "",
  };

  const loginValidationSchema = Yup.object({
    email: Yup.string()
      .email("Please enter a valid email address")
      .required("Email is required"),

    password: Yup.string().required("Password is required"),
  });

  const handleSubmit = async (
    values: LoginFormValues,
    { setSubmitting }: FormikHelpers<LoginFormValues>,
  ) => {
    try {
      const response = await login(values).unwrap();
      dispatch(
        setCredentials({
          token: response?.data?.token,
        }),
      );
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error("Invalid email or password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="glass-card p-6 sm:p-8">
        {/* =========================
            LOGO
        ========================== */}
        <div className="flex justify-center">
          <img src={logo} width={60} height={60} alt="Habit Tracker Logo" />
        </div>

        {/* =========================
            HEADING
        ========================== */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Login to continue your habit journey
          </p>
        </div>

        {/* =========================
            FORMIK
        ========================== */}
        <Formik
          initialValues={initialValues}
          validationSchema={loginValidationSchema}
          onSubmit={handleSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            isSubmitting,
          }) => (
            <Form className="space-y-5">
              {/* =========================
                  EMAIL
              ========================== */}
              <div>
                <label
                  htmlFor="email"
                  className="
                    mb-2 block
                    text-sm font-medium
                    text-[var(--text-primary)]
                  "
                >
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`
                    w-full rounded-lg
                    border
                    bg-[var(--surface)]
                    px-4 py-3
                    text-sm
                    text-[var(--text-primary)]
                    outline-none
                    placeholder:text-[var(--text-muted)]
                    transition

                    focus:border-[var(--primary)]
                    focus:ring-2
                    focus:ring-[var(--primary)]/20

                    ${
                      touched.email && errors.email
                        ? "border-[var(--danger)]"
                        : "border-[var(--border)]"
                    }
                  `}
                />

                <ErrorMessage
                  name="email"
                  component="p"
                  className="mt-1 text-xs text-[var(--danger)]"
                />
              </div>

              {/* =========================
                  PASSWORD
              ========================== */}
              <div>
                {/* Label + Forgot Password */}
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="
                      text-sm font-medium
                      text-[var(--text-primary)]
                    "
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    className="
                      text-xs
                      text-[var(--primary)]
                      transition
                      hover:text-[var(--primary-hover)]
                    "
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Password Input */}
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`
                      w-full rounded-lg
                      border
                      bg-[var(--surface)]
                      px-4 py-3 pr-12
                      text-sm
                      text-[var(--text-primary)]
                      outline-none
                      placeholder:text-[var(--text-muted)]
                      transition

                      focus:border-[var(--primary)]
                      focus:ring-2
                      focus:ring-[var(--primary)]/20

                      ${
                        touched.password && errors.password
                          ? "border-[var(--danger)]"
                          : "border-[var(--border)]"
                      }
                    `}
                  />

                  {/* Show / Hide Password */}
                  <button
                    type="button"
                    onClick={() => setShowPassword((previous) => !previous)}
                    className="
                      absolute
                      right-3
                      top-1/2
                      -translate-y-1/2
                      text-[var(--text-muted)]
                      transition
                      hover:text-[var(--text-primary)]
                    "
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <ErrorMessage
                  name="password"
                  component="p"
                  className="mt-1 text-xs text-[var(--danger)]"
                />
              </div>

              {/* =========================
                  LOGIN BUTTON
              ========================== */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  w-full
                  rounded-lg
                  bg-[var(--primary)]
                  py-3
                  text-sm font-medium
                  text-white
                  transition

                  hover:bg-[var(--primary-hover)]

                  disabled:cursor-not-allowed
                  disabled:opacity-60

                  focus:outline-none
                  focus:ring-2
                  focus:ring-[var(--primary)]/30
                "
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </button>
            </Form>
          )}
        </Formik>

        {/* =========================
            DIVIDER
        ========================== */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-[var(--border)]" />

          <span className="text-xs text-[var(--text-muted)]">
            or continue with
          </span>

          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>

        {/* =========================
            SOCIAL LOGIN
        ========================== */}
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            className="
              rounded-lg
              border border-[var(--border)]
              bg-[var(--surface)]
              py-3
              text-sm
              text-[var(--text-secondary)]
              transition
              hover:bg-[var(--surface-hover)]
              hover:text-[var(--text-primary)]
            "
          >
            Google
          </button>

          <button
            type="button"
            className="
              rounded-lg
              border border-[var(--border)]
              bg-[var(--surface)]
              py-3
              text-sm
              text-[var(--text-secondary)]
              transition
              hover:bg-[var(--surface-hover)]
              hover:text-[var(--text-primary)]
            "
          >
            GitHub
          </button>

          <button
            type="button"
            className="
              rounded-lg
              border border-[var(--border)]
              bg-[var(--surface)]
              py-3
              text-sm
              text-[var(--text-secondary)]
              transition
              hover:bg-[var(--surface-hover)]
              hover:text-[var(--text-primary)]
            "
          >
            Apple
          </button>
        </div>

        {/* =========================
            REGISTER LINK
        ========================== */}
        <p className="mt-7 text-center text-sm text-[var(--text-secondary)]">
          Don't have an account?{" "}
          <button
            type="button"
            className="
              font-medium
              text-[var(--primary)]
              hover:text-[var(--primary-hover)]
            "
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
