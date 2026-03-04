
export const scrollToFirstError = (errors) => {
    const firstErrorField = Object.keys(errors)[0];
    console.log(firstErrorField, "firstErrorField");

    // If the error is the day_parting nested object, prefer the data-field anchor
    if (errors.day_parting) {
        setTimeout(() => {
            const anchor = document.querySelector('[data-field="day_parting"]');
            if (anchor) {
                anchor.scrollIntoView({ behavior: 'smooth', block: 'center' });
                if (typeof anchor.focus === 'function') anchor.focus();
                return;
            }

            // Fallback: find element with the exact message text
            const dayPartingMsg = typeof errors.day_parting === 'string' ? errors.day_parting.trim() : null;
            if (dayPartingMsg) {
                const nodes = Array.from(document.querySelectorAll('p, span, div'));
                const match = nodes.find(n => n.textContent && n.textContent.trim() === dayPartingMsg);
                if (match) {
                    match.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    if (typeof match.focus === 'function') match.focus();
                    return;
                }
            }
        }, 100);
        return;
    }

    if (firstErrorField) {
        setTimeout(() => {
            const errorElement = document.querySelector(`[name="${firstErrorField}"]`);
            if (errorElement) {
                errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        }, 100); // Delay execution to allow rendering
    }
};


export const handleFormSubmit = async (validateForm, setTouched, handleSubmit) => {
    const errors = await validateForm();
    if (Object.keys(errors).length > 0) {
        // Mark all fields with errors as touched
        const touchedFields = Object.keys(errors).reduce((acc, key) => {
            acc[key] = true;
            return acc;
        }, {});
        setTouched(touchedFields);
        scrollToFirstError(errors);
        console.log("errors errors ::: ", errors)
        return;
    }
    handleSubmit();
};
