
from pathlib import Path

import streamlit as st
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt


# --------------------------------------------------
# CONFIGURATION
# --------------------------------------------------

st.set_page_config(
    page_title="The Atelier | Computational Laboratory",
    page_icon="⚗",
    layout="wide",
    initial_sidebar_state="expanded"
)

st.title("The Atelier")
st.subheader("Computational Laboratory")

st.markdown(
    """
    A local scientific computing environment.

    Explore datasets, investigate relationships between variables,
    and develop quantitative understanding through experimentation.
    """
)

st.divider()


# --------------------------------------------------
# SIDEBAR
# --------------------------------------------------

st.sidebar.title("Laboratory")

section = st.sidebar.radio(
    "Select workspace",
    [
        "Data Explorer",
        "Statistical Analysis",
        "Visualization",
        "Research Notes"
    ]
)

st.sidebar.divider()
st.sidebar.caption("THE ATELIER · OFFLINE EDITION")


# --------------------------------------------------
# DATA LOADING
# --------------------------------------------------

@st.cache_data
def load_data(file):
    return pd.read_csv(file)


def get_dataset():
    uploaded_file = st.file_uploader(
        "Upload a CSV dataset",
        type=["csv"]
    )

    if uploaded_file is not None:
        try:
            return load_data(uploaded_file)
        except Exception as error:
            st.error(f"Could not read dataset: {error}")

    return None


df = get_dataset()


# --------------------------------------------------
# DATA EXPLORER
# --------------------------------------------------

if section == "Data Explorer":

    st.header("Data Explorer")

    if df is not None:

        col1, col2, col3 = st.columns(3)

        col1.metric("Observations", df.shape[0])
        col2.metric("Variables", df.shape[1])
        col3.metric(
            "Missing values",
            int(df.isna().sum().sum())
        )

        st.subheader("Dataset preview")
        st.dataframe(df.head(100), use_container_width=True)

        st.subheader("Variable information")

        info = pd.DataFrame({
            "Variable": df.columns,
            "Data type": df.dtypes.astype(str).values,
            "Missing values": df.isna().sum().values,
            "Unique values": df.nunique().values
        })

        st.dataframe(info, use_container_width=True)

        st.subheader("Descriptive statistics")
        st.dataframe(
            df.describe(include="all").T,
            use_container_width=True
        )

    else:
        st.info("Upload a CSV file to begin exploring your data.")


# --------------------------------------------------
# STATISTICAL ANALYSIS
# --------------------------------------------------

elif section == "Statistical Analysis":

    st.header("Statistical Analysis")

    if df is not None:

        numeric_df = df.select_dtypes(include=np.number)

        if numeric_df.empty:
            st.warning("No numerical variables were found.")
        else:

            st.subheader("Correlation matrix")

            correlation = numeric_df.corr()

            st.dataframe(
                correlation.style.format("{:.3f}"),
                use_container_width=True
            )

            st.subheader("Variable analysis")

            variable = st.selectbox(
                "Choose a numerical variable",
                numeric_df.columns
            )

            values = numeric_df[variable].dropna()

            c1, c2, c3 = st.columns(3)

            c1.metric("Mean", f"{values.mean():.4f}")
            c2.metric("Median", f"{values.median():.4f}")
            c3.metric("Standard deviation", f"{values.std():.4f}")

            st.write("Quantiles")

            st.dataframe(
                values.quantile(
                    [0, 0.25, 0.5, 0.75, 1]
                ).rename("Value"),
                use_container_width=True
            )

    else:
        st.info("Upload a dataset first.")


# --------------------------------------------------
# VISUALIZATION
# --------------------------------------------------

elif section == "Visualization":

    st.header("Visualization Studio")

    if df is not None:

        numeric_columns = list(
            df.select_dtypes(include=np.number).columns
        )

        if not numeric_columns:
            st.warning("No numerical variables available.")
        else:

            chart_type = st.selectbox(
                "Visualization type",
                [
                    "Histogram",
                    "Scatter plot",
                    "Line plot",
                    "Box plot"
                ]
            )

            x = st.selectbox(
                "X variable",
                numeric_columns
            )

            y = None

            if chart_type in ["Scatter plot", "Line plot"]:
                y_options = [
                    column for column in numeric_columns
                    if column != x
                ]

                if y_options:
                    y = st.selectbox("Y variable", y_options)

            fig, ax = plt.subplots(figsize=(9, 5))

            if chart_type == "Histogram":
                ax.hist(
                    df[x].dropna(),
                    bins=30,
                    edgecolor="black"
                )
                ax.set_xlabel(x)
                ax.set_ylabel("Frequency")

            elif chart_type == "Scatter plot" and y:
                ax.scatter(df[x], df[y], alpha=0.6)
                ax.set_xlabel(x)
                ax.set_ylabel(y)

            elif chart_type == "Line plot" and y:
                ax.plot(df[x], df[y])
                ax.set_xlabel(x)
                ax.set_ylabel(y)

            elif chart_type == "Box plot":
                ax.boxplot(df[x].dropna())
                ax.set_ylabel(x)

            ax.set_title(chart_type)
            ax.grid(alpha=0.2)

            st.pyplot(fig)
            plt.close(fig)

    else:
        st.info("Upload a dataset first.")


# --------------------------------------------------
# RESEARCH NOTES
# --------------------------------------------------

elif section == "Research Notes":

    st.header("Research Notebook")

    title = st.text_input("Experiment title")

    hypothesis = st.text_area(
        "Research question / hypothesis"
    )

    observations = st.text_area(
        "Observations and interpretation",
        height=200
    )

    if st.button("Prepare research record"):

        if title.strip():

            record = f"""
# {title}

## Research question / hypothesis

{hypothesis}

## Observations

{observations}
"""

            st.download_button(
                "Download research record",
                data=record,
                file_name="research_record.md",
                mime="text/markdown"
            )

        else:
            st.warning("Please enter an experiment title.")


st.divider()

st.caption(
    "The Atelier Computational Laboratory · "
    "Local scientific workspace"
)
