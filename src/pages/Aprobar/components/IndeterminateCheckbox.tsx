import React from "react";

function IndeterminateCheckbox({ indeterminate, ...rest }) {
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (typeof indeterminate === "boolean") {
      ref.current.indeterminate = !rest.checked && indeterminate;
    }
  }, [ref, indeterminate]);

  return <input className="form-checkbox rounded text-primary content-center" type="checkbox" ref={ref} {...rest} />;
}

export default IndeterminateCheckbox;

