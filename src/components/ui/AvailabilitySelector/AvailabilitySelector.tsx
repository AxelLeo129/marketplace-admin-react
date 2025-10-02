import { useState, useEffect } from 'react';
import { FormItem } from '@/components/ui/Form';
import { Button } from 'antd';
import Select from '@/components/ui/Select';
import { TimePicker } from 'antd';
import dayjs from 'dayjs';

const daysOfWeek = [
    { label: 'Monday', value: 'Monday' },
    { label: 'Tuesday', value: 'Tuesday' },
    { label: 'Wednesday', value: 'Wednesday' },
    { label: 'Thursday', value: 'Thursday' },
    { label: 'Friday', value: 'Friday' },
    { label: 'Saturday', value: 'Saturday' },
    { label: 'Sunday', value: 'Sunday' },
];

const AvailabilitySelector = ({ values, setFieldValue }: { values: any, setFieldValue: any }) => {
    const [availability, setAvailability] = useState(
        Array.isArray(values.availability) && values.availability.length > 0
            ? values.availability
            : []
    );

    useEffect(() => {
        if (Array.isArray(values.availability)) {
            setAvailability(values.availability);
        }
    }, [values.availability]);

    const handleAddAvailability = () => {
        const newAvailability = [...availability, { day: '', start: 0, end: 0 }];
        setAvailability(newAvailability);
        setFieldValue('availability', newAvailability);
    };

    const handleRemoveAvailability = (index: any) => {
        const updatedAvailability = availability.filter((_: any, i: any) => i !== index);
        setAvailability(updatedAvailability);
        setFieldValue('availability', updatedAvailability);
    };

    const convertMinutesToDayjs = (minutes: number) => {
        return dayjs().hour(Math.floor(minutes / 60)).minute(minutes % 60);
    };

    const convertDayjsToMinutes = (time: dayjs.Dayjs | null) => {
        if (!time) return 0;
        return time.hour() * 60 + time.minute();
    };

    const validateTimeRange = (start: number, end: number) => {
        return start < end;
    };

    return (
        <div>
            <style>
                {`
            .custom-timepicker .ant-picker-ok button {
                opacity: 1 !important;
                visibility: visible !important;
                background-color: #1890ff !important;
                color: white !important;
                padding: 5px 10px !important;
                border-radius: 4px !important;
                border: none !important;
                cursor: pointer !important;
            }
            `}
            </style>
            {availability.map((slot: any, index: any) => {
                const isTimeRangeValid = validateTimeRange(slot.start, slot.end);

                return (
                    <div key={index} className="flex items-center gap-4 mb-2">
                        <FormItem label="Día">
                            <Select
                                options={daysOfWeek}
                                value={daysOfWeek.find(day => day.value === slot.day) || null}
                                onChange={(option) => {
                                    const updatedAvailability = [...availability];
                                    const updatedSlot = { ...updatedAvailability[index], day: option?.value || '' };
                                    updatedAvailability[index] = updatedSlot;
                                    setAvailability(updatedAvailability);
                                    setFieldValue('availability', updatedAvailability);
                                }}
                            />
                        </FormItem>
                        <FormItem label="Inicio">
                            <TimePicker
                                value={convertMinutesToDayjs(slot.start)}
                                onChange={(time: dayjs.Dayjs | null) => {
                                    const updatedAvailability = [...availability];
                                    const updatedSlot = { ...updatedAvailability[index], start: convertDayjsToMinutes(time) };
                                    updatedAvailability[index] = updatedSlot;
                                    setAvailability(updatedAvailability);
                                    setFieldValue('availability', updatedAvailability);
                                }}
                                format="HH:mm"
                                popupClassName="custom-timepicker"
                            />

                        </FormItem>
                        <FormItem label="Fin">
                            <TimePicker
                                value={convertMinutesToDayjs(slot.end)}
                                onChange={(time: dayjs.Dayjs | null) => {
                                    const updatedAvailability = [...availability];
                                    const updatedSlot = { ...updatedAvailability[index], end: convertDayjsToMinutes(time) };
                                    updatedAvailability[index] = updatedSlot;
                                    setAvailability(updatedAvailability);
                                    setFieldValue('availability', updatedAvailability);
                                }}
                                format="HH:mm"
                                popupClassName="custom-timepicker"
                            />
                        </FormItem>
                        {!isTimeRangeValid && (
                            <span className="text-red-500">La hora de inicio no puede ser mayor que la de fin.</span>
                        )}
                        <Button
                            type="default"
                            onClick={() => handleRemoveAvailability(index)}
                            className="bg-red-500 hover:bg-red-600 text-white"
                        >
                            Eliminar
                        </Button>
                    </div>
                );
            })}
            <Button
                type="default"
                onClick={handleAddAvailability}
                className="bg-blue-500 hover:bg-blue-600 text-white"
            >
                Agregar Horario
            </Button>
        </div>
    );
};

export default AvailabilitySelector;