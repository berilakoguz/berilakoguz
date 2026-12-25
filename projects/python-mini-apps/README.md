# Python mini apps

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

Three early desktop exercises covering Tkinter events, date selection and Pygame drawing.

| Script | Focus |
| --- | --- |
| [vocabulary.py](vocabulary.py) | Practice English words with Turkish answers and feedback |
| [budget_form.py](budget_form.py) | Explore a reminder form with date controls and checkboxes |
| [shapes.py](shapes.py) | Draw lines and circles in a Pygame event loop |

Use a Python 3.12 installation with Tk support.

```sh
python vocabulary.py
python -m pip install tkcalendar pygame
python budget_form.py
python shapes.py
```

Close each window before starting the next. The reminder form is a UI exercise. Its submit handler does not send email or schedule events.
