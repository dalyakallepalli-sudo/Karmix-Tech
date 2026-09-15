"""Streamlit interface for the AI Customer Support Prompt System."""
from pathlib import Path
import streamlit as st
from services.gemini_service import GeminiService
from services.prompt_workflow import SupportWorkflow

st.set_page_config(page_title="AI Customer Support Prompt System", page_icon="🤖", layout="wide")

ROOT = Path(__file__).parent
if "messages" not in st.session_state:
    st.session_state.messages = []
if "last_result" not in st.session_state:
    st.session_state.last_result = None

@st.cache_resource
def get_workflow():
    return SupportWorkflow(gemini=GeminiService())

workflow = get_workflow()
customers = workflow.customers

st.title("🤖 AI Customer Support Prompt System")
st.caption("Context-Aware AI Support Assistant | Karmix Tech Prompt Engineering Project 2")

with st.sidebar:
    st.header("Support Console")
    st.caption("DEMO MODE: all customer and policy data is fictional.")
    if workflow.gemini.available:
        st.success("Gemini API key configured")
    else:
        st.info("Gemini key not configured. Safe local fallback is active.")

    customer_names = [f"{item['name']} ({item['customer_id']})" for item in customers]
    selected_label = st.selectbox("Select demo customer", customer_names)
    selected_customer = customers[customer_names.index(selected_label)]
    with st.expander("Customer information", expanded=True):
        st.write(f"**Name:** {selected_customer['name']}")
        st.write(f"**Email:** {selected_customer['email']}")
        st.write(f"**Customer ID:** {selected_customer['customer_id']}")
    with st.expander("Order information", expanded=True):
        st.write(f"**Order:** {selected_customer['order_id']}")
        st.write(f"**Product:** {selected_customer['product']}")
        st.write(f"**Status:** {selected_customer['order_status']}")
        st.write(f"**Expected delivery:** {selected_customer['expected_delivery']}")
        st.write(f"**Payment:** {selected_customer['payment_status']}")
    show_details = st.checkbox("Show AI Workflow Details")
    if st.button("Clear conversation", use_container_width=True):
        st.session_state.messages = []
        st.session_state.last_result = None
        st.rerun()

st.subheader("Customer Support Chat")
for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.write(message["content"])

query = st.chat_input("How can we help you today?")
if query:
    st.session_state.messages.append({"role": "user", "content": query})
    with st.chat_message("user"):
        st.write(query)
    history = st.session_state.messages[:-1]
    with st.status("Running support workflow", expanded=True) as status:
        result = workflow.run(query, selected_customer, history)
        st.write(f"Intent detected: {result.intent}")
        st.write(f"Sentiment detected: {result.sentiment}")
        st.write("Context retrieved")
        st.write(f"Prompt selected: {result.prompt_type}")
        st.write("Response evaluated")
        status.update(label="Workflow complete", state="complete", expanded=False)
    st.session_state.last_result = result
    st.session_state.messages.append({"role": "assistant", "content": result.response})
    with st.chat_message("assistant"):
        st.write(result.response)
        if result.escalation_required:
            st.warning("Escalation Required")
        if result.error:
            st.info("Gemini was unavailable, so a safe local response was used.")

result = st.session_state.last_result
if result and show_details:
    st.divider()
    st.subheader("Workflow Details")
    columns = st.columns(3)
    columns[0].metric("Intent", result.intent)
    columns[1].metric("Sentiment", result.sentiment)
    columns[2].metric("Escalation", "Required" if result.escalation_required else "Not required")
    with st.expander("Retrieved context"):
        st.json(result.context)
    with st.expander("Knowledge selected"):
        st.json(result.knowledge)
    with st.expander("Evaluation result"):
        st.json(result.evaluation.as_dict())
    if result.escalation_reasons:
        st.write("**Escalation reasons:** " + "; ".join(result.escalation_reasons))
